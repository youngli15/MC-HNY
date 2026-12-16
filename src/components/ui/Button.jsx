import './Button.css'

/** variant: 'primary' (red) | 'secondary' (green) | 'quiet' (text only) */
export default function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...props
}) {
  return (
    <button type={type} className={`button button--${variant} ${className}`} {...props}>
      {children}
    </button>
  )
}
