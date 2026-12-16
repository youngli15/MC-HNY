import { useEffect, useRef, useState } from 'react'
import ScreenLayout from '../components/layout/ScreenLayout.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import TextField from '../components/ui/TextField.jsx'
import MyrtleLogo from '../components/ui/MyrtleLogo.jsx'
import { Eye } from '../components/ui/icons.jsx'
import { useNavigation } from '../navigation/NavigationContext.js'
import { useVault } from '../vault/VaultContext.js'
import { content } from '../content/siteContent.js'
import './PasswordScreen.css'

// A short pause to enjoy "Unlocked!" and let the phone keyboard close.
const UNLOCK_PAUSE_MS = 600

export default function PasswordScreen() {
  const { goTo } = useNavigation()
  const { unlock: openVault } = useVault()
  const [value, setValue] = useState('')
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState('')
  const [shaking, setShaking] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [busy, setBusy] = useState(false) // opening the locked gift takes a moment
  const inputRef = useRef(null)
  const timer = useRef(null)
  const text = content.password

  useEffect(() => () => clearTimeout(timer.current), [])

  function fail(message) {
    setError(message)
    setShaking(true)
    inputRef.current.focus()
    inputRef.current.select()
  }

  async function unlock() {
    if (unlocked || busy) return

    // Spaces added by a phone keyboard are ignored.
    const typed = value.trim()
    if (!typed) return fail(text.errors.empty)

    // The password is not compared with a saved copy. It is the key that opens the
    // locked photos, letter and songs: the right one opens them, a wrong one cannot.
    setBusy(true)
    const result = await openVault(typed)
    setBusy(false)
    if (result !== 'ok') return fail(text.errors[result])

    setError('')
    setUnlocked(true)
    inputRef.current.blur()
    timer.current = setTimeout(() => goTo('present', { transition: 'snowfill' }), UNLOCK_PAUSE_MS)
  }

  return (
    <ScreenLayout
      title={text.title}
      hideTitle
      className="password"
      header={<MyrtleLogo />}
      footer={text.footer}
    >
      <div
        className={shaking ? 'password__card password__card--shake' : 'password__card'}
        onAnimationEnd={() => setShaking(false)}
      >
        <Card>
          <h2 className="password__heading">{text.heading}</h2>
          {/* Not a <form> on purpose: some in-app previews block form submitting,
              which would stop both the button and the keyboard's Go key. */}
          <div className="password__fields">
            <TextField
              ref={inputRef}
              label={text.label}
              placeholder={text.placeholder}
              type={visible ? 'text' : 'password'}
              value={value}
              readOnly={unlocked || busy}
              error={error}
              onChange={(event) => {
                setValue(event.target.value)
                setError('')
              }}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.nativeEvent.isComposing) unlock()
              }}
              trailing={
                <button
                  type="button"
                  className="password__reveal"
                  aria-label={visible ? 'Hide password' : 'Show password'}
                  // keeps the phone keyboard open while tapping the eye
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => setVisible((current) => !current)}
                >
                  <Eye crossed={visible} />
                </button>
              }
            />
            <Button
              variant={unlocked ? 'secondary' : 'primary'}
              className="password__submit"
              disabled={busy}
              onClick={unlock}
            >
              {unlocked ? text.unlocked : busy ? text.checking : text.button}
            </Button>
          </div>
          <p className="visually-hidden" role="status">
            {unlocked ? text.unlocked : ''}
          </p>
        </Card>
      </div>
    </ScreenLayout>
  )
}
