import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'danger' | 'ghost' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#5B6EF5] text-white hover:bg-[#7080F7] active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed',
  danger:
    'bg-[#E84040] text-white hover:bg-[#F05555] active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed',
  ghost:
    'bg-transparent text-[#E8EAF0] hover:bg-[#1E2330] active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed',
  outline:
    'bg-transparent border border-[#2A2F3E] text-[#E8EAF0] hover:bg-[#1E2330] active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 py-0 text-[11px] rounded-[4px]',
  md: 'h-10 px-5 py-0 text-[15px] rounded-[8px]',
  lg: 'h-12 px-6 py-0 text-[17px] rounded-[8px]',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center font-semibold transition-all duration-[150ms] cubic-bezier(0.4,0,0.2,1)',
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}
