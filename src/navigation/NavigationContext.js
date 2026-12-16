import { createContext, useContext } from 'react'

export const NavigationContext = createContext(null)

/**
 * Use inside any component:
 *   const { goTo, goBack, screenId } = useNavigation()
 */
export function useNavigation() {
  const navigation = useContext(NavigationContext)
  if (!navigation) {
    throw new Error('useNavigation must be used inside <NavigationProvider>.')
  }
  return navigation
}
