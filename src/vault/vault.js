import vaultUrl from 'virtual:vault-url'

// How the private content is opened (the file is made by tools/vault-plugin.js):
//   [4 letters XMS1][iterations][salt][iv][encrypted data]
// The password is stretched into a key (PBKDF2), which opens the data (AES-GCM).
// A wrong password simply fails to open it. The password itself is not stored anywhere.

const HEADER = 36

let download = null

/** Starts downloading the locked file early, while she is still typing the password. */
export function prefetch() {
  download ??= fetch(vaultUrl).then((response) => {
    if (!response.ok) throw new Error('vault download failed')
    return response.arrayBuffer()
  })
  download.catch(() => { download = null }) // try again next time
  return download
}

/** Opens the vault. Gives the content, or throws an Error whose message is 'wrong', 'offline' or 'insecure'. */
export async function openVault(password) {
  const secret = password.trim()
  if (!window.crypto?.subtle) {
    // Only on your own phone while running `npm run dev` over Wi-Fi (plain http)
    if (import.meta.env.DEV) return parse(await devOpen(secret))
    throw new Error('insecure')
  }

  let bytes
  try {
    bytes = await prefetch()
  } catch {
    throw new Error('offline')
  }

  const view = new DataView(bytes)
  const iterations = view.getUint32(4)
  const salt = bytes.slice(8, 24)
  const iv = bytes.slice(24, HEADER)
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  )
  try {
    return parse(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, bytes.slice(HEADER)))
  } catch {
    throw new Error('wrong')
  }
}

async function devOpen(secret) {
  let response
  try {
    response = await fetch('/__dev-vault', { method: 'POST', body: secret })
  } catch {
    throw new Error('offline')
  }
  if (response.status === 401) throw new Error('wrong')
  if (!response.ok) throw new Error('offline')
  return response.arrayBuffer()
}

// [4 bytes: size of the list][the list, as JSON][every file, one after the other]
function parse(buffer) {
  const size = new DataView(buffer).getUint32(0)
  const manifest = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size)))
  let offset = 4 + size
  const urls = {}
  for (const { key, type, length } of manifest.files) {
    urls[key] = URL.createObjectURL(new Blob([buffer.slice(offset, offset + length)], { type }))
    offset += length
  }
  const { letter, pictures, music, bookLogo } = manifest
  return { letter, pictures, music, bookLogo, urls }
}
