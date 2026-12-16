import { useId } from 'react'
import './TextField.css'

/**
 * A labelled input, designed to sit on a cream card.
 *   error     message shown under the input
 *   trailing  something placed inside the right edge, such as a small button
 */
export default function TextField({ label, error, trailing, className = '', ...props }) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className={`field ${className}`}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div className={trailing ? 'field__control field__control--trailing' : 'field__control'}>
        <input
          id={id}
          className="field__input"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        {trailing && <div className="field__trailing">{trailing}</div>}
      </div>
      {error && (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
