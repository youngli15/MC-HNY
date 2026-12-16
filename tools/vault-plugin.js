// Locks your private content (letter, photos, songs, notes) with your password.
//
//  - `npm run build` writes ONE encrypted file, dist/vault-xxxx.bin. Nothing private is left
//    anywhere else in the finished website.
//  - `npm run dev` makes the same file on the fly, so the site behaves the same while you edit.
//
// The password comes from password.txt. It is never put into the website.
import { createCipheriv, pbkdf2Sync, randomBytes, createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { extname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const ITERATIONS = 600_000 // makes guessing the password very slow
const MAGIC = Buffer.from('XMS1')
const TYPES = {
  '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.aac': 'audio/aac', '.wav': 'audio/wav',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.avif': 'image/avif', '.svg': 'image/svg+xml',
}

export default function vaultPlugin() {
  let root = process.cwd()
  let command = 'serve'
  let built = null // { bytes, name } made at the start of a build
  const VIRTUAL = '\0virtual:vault-url'

  const readPassword = () => {
    const file = join(root, 'password.txt')
    if (!existsSync(file)) throw new Error('password.txt is missing. Create it next to package.json and type the password in it.')
    const password = readFileSync(file, 'utf8').trim()
    if (!password) throw new Error('password.txt is empty. Type the password in it.')
    return password
  }

  // The words (letter, photos, music) are small plain files: load them fresh each time.
  const loadData = async (name) => {
    const url = pathToFileURL(join(root, 'src/content', name)).href + `?t=${Date.now()}`
    return Object.values(await import(url))[0]
  }

  const missing = []
  const pack = (list, kind, folder) => {
    const files = []
    for (const name of new Set(list.filter(Boolean))) {
      const path = join(root, folder, name)
      if (existsSync(path)) files.push({ key: `${kind}/${name}`, type: TYPES[extname(name).toLowerCase()] ?? 'application/octet-stream', path })
      else missing.push(`${folder}/${name}`)
    }
    return files
  }

  async function makePackage() {
    missing.length = 0
    const [letter, pictures, music] = await Promise.all(['letter.js', 'pictures.js', 'music.js'].map(loadData))
    const logoFolder = join(root, 'src/assets/images')
    const logo = existsSync(logoFolder) ? readdirSync(logoFolder).find((f) => /^book-logo\.(svg|png|webp|jpg)$/i.test(f)) : null
    const files = [
      ...pack(music.tracks.flatMap((t) => [t.file, t.cover]), 'music', 'src/assets/music'),
      ...pack(pictures.photos.map((p) => p.file), 'pictures', 'src/assets/pictures'),
      ...(logo ? pack([logo], 'images', 'src/assets/images') : []),
    ]
    const manifest = Buffer.from(JSON.stringify({
      letter, pictures, music, bookLogo: logo,
      files: files.map((f) => ({ key: f.key, type: f.type, length: readFileSync(f.path).length })),
    }))
    const head = Buffer.alloc(4)
    head.writeUInt32BE(manifest.length)
    return { plain: Buffer.concat([head, manifest, ...files.map((f) => readFileSync(f.path))]), missing: [...missing] }
  }

  async function makeVault() {
    const password = readPassword()
    const { plain, missing: lost } = await makePackage()
    const salt = randomBytes(16)
    const iv = randomBytes(12)
    const key = pbkdf2Sync(password, salt, ITERATIONS, 32, 'sha256')
    const cipher = createCipheriv('aes-256-gcm', key, iv)
    const locked = Buffer.concat([cipher.update(plain), cipher.final(), cipher.getAuthTag()])
    const iterations = Buffer.alloc(4)
    iterations.writeUInt32BE(ITERATIONS)
    const bytes = Buffer.concat([MAGIC, iterations, salt, iv, locked])
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 10)
    return { bytes, name: `vault-${hash}.bin`, plain, lost, password }
  }

  return {
    name: 'christmas-vault',
    configResolved: (config) => { root = config.root; command = config.command },

    resolveId: (id) => (id === 'virtual:vault-url' ? VIRTUAL : undefined),
    load(id) {
      if (id !== VIRTUAL) return undefined
      return `export default ${JSON.stringify(built ? `./${built.name}` : '/vault.bin')}`
    },

    // ---- npm run build
    async buildStart() {
      readPassword() // stops with a clear message if password.txt is missing
      if (command === 'build') {
        built = await makeVault()
        if (built.lost.length) this.warn(`These files are listed in your content but missing, so they were left out:\n  ${built.lost.join('\n  ')}`)
        this.info?.(`Locked your private content into ${built.name} (${(built.bytes.length / 1048576).toFixed(1)} MB)`)
      }
    },
    generateBundle() {
      if (built) this.emitFile({ type: 'asset', fileName: built.name, source: built.bytes })
    },

    // ---- npm run dev
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        try {
          if (req.url === '/vault.bin') {
            const vault = await makeVault()
            if (vault.lost.length) server.config.logger.warn(`Missing files listed in your content:\n  ${vault.lost.join('\n  ')}`)
            res.setHeader('Content-Type', 'application/octet-stream')
            return res.end(vault.bytes)
          }
          if (req.url === '/__dev-password') return res.end(readPassword()) // dev server only
          if (req.url === '/__dev-vault' && req.method === 'POST') {
            // Phones on your Wi-Fi open the dev site over plain http, where the browser has no
            // encryption tools. Here the dev server checks the password and hands over the data.
            let body = ''
            for await (const chunk of req) body += chunk
            if (body.trim() !== readPassword()) { res.statusCode = 401; return res.end() }
            return res.end((await makePackage()).plain)
          }
        } catch (error) {
          res.statusCode = 500
          return res.end(String(error.message))
        }
        next()
      })
    },
  }
}
