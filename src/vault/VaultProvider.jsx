import { useCallback, useEffect, useMemo, useState } from 'react'
import { VaultContext } from './VaultContext.js'
import { openVault, prefetch } from './vault.js'

/** Holds the opened private content for the whole website. */
export function VaultProvider({ children }) {
  const [data, setData] = useState(null)

  const unlock = useCallback(async (password) => {
    try {
      setData(await openVault(password))
      return 'ok'
    } catch (error) {
      return ['wrong', 'insecure'].includes(error.message) ? error.message : 'offline'
    }
  }, [])

  useEffect(() => {
    prefetch().catch(() => {}) // start downloading while she reads the first pages
    // On your own computer the "Pages" menu needs the content, so open it by itself.
    if (import.meta.env.DEV) {
      fetch('/__dev-password').then((r) => r.text()).then(unlock).catch(() => {})
    }
  }, [unlock])

  const url = useCallback(
    (kind, name) => {
      const found = data?.urls[`${kind}/${name}`]
      if (!found && data && name && import.meta.env.DEV) {
        console.warn(
          /\.hei[cf]$/i.test(name)
            ? `"${name}" is a HEIC photo, which most browsers cannot show. Convert it to .jpg and use that name.`
            : `"${name}" was not found in src/assets/${kind === 'music' ? 'music' : kind === 'pictures' ? 'pictures' : 'images'}/ (or the file type is not supported).`,
        )
      }
      return found
    },
    [data],
  )

  const value = useMemo(() => ({ data, unlock, url }), [data, unlock, url])
  return <VaultContext.Provider value={value}>{children}</VaultContext.Provider>
}
