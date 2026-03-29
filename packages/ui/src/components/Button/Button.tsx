import type { ButtonProps } from './Button.types'
import { BASE_CLASSES, VARIANT_CLASSES, SIZE_CLASSES } from './Button.constants'

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className].join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}
