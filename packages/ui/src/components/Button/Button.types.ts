import type { ButtonHTMLAttributes } from 'react'
import type { BUTTON_VARIANTS, BUTTON_SIZES } from './Button.constants'

export type ButtonVariant = (typeof BUTTON_VARIANTS)[number]
export type ButtonSize = (typeof BUTTON_SIZES)[number]

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}
