import { useEffect, useRef } from 'react'
import { useNavigation } from '../../navigation/NavigationContext.js'
import { SCREENS } from '../../navigation/screens.js'
import Button from '../ui/Button.jsx'
import { ChevronLeft } from '../ui/icons.jsx'
import './ScreenLayout.css'

/**
 * The shared shape of a page: top, middle and bottom.
 *
 *   <ScreenLayout title="Letter" header={...} footer="Merry Christmas">
 *     middle content
 *   </ScreenLayout>
 *
 * Add hideTitle to keep the title for screen readers only.
 * A back button appears by itself when the page has `back` in screens.js.
 */
export default function ScreenLayout({
  title,
  intro,
  hideTitle = false,
  header,
  footer,
  className = '',
  children,
}) {
  const { screenId, goBack, isTransitioning, hasNavigated } = useNavigation()
  const parentId = SCREENS[screenId].back
  const titleRef = useRef(null)

  // After changing pages, move keyboard and screen-reader focus to the new title.
  useEffect(() => {
    if (hasNavigated && !isTransitioning) {
      titleRef.current?.focus({ preventScroll: true })
    }
  }, [hasNavigated, isTransitioning])

  return (
    <div className={`screen ${className}`}>
      <header className="screen__top">
        {parentId && (
          <Button variant="quiet" className="screen__back" onClick={() => goBack()}>
            <ChevronLeft />
            {SCREENS[parentId].label}
          </Button>
        )}
        {header}
      </header>

      <div className="screen__main">
        <div className={hideTitle ? 'visually-hidden' : 'screen__heading'}>
          <h1 ref={titleRef} tabIndex={-1} className="screen__title">
            {title}
          </h1>
          {intro && <p className="screen__intro">{intro}</p>}
        </div>
        {children}
      </div>

      <footer className="screen__bottom">{footer}</footer>
    </div>
  )
}
