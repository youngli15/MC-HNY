import { createContext, useContext } from 'react'

export const VaultContext = createContext(null)

/**
 * Your private content, available after the password is entered:
 *   const { data, url } = useVault()
 *   data.letter, data.pictures, data.music    the words (null until unlocked)
 *   url('pictures', 'me.jpg')                 the address of one of your files
 */
export function useVault() {
  const vault = useContext(VaultContext)
  if (!vault) throw new Error('useVault must be used inside <VaultProvider>.')
  return vault
}
