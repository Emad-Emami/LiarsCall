export const BUTTON_VARIANTS = ['primary', 'danger', 'ghost', 'outline'] as const
export const BUTTON_SIZES = ['sm', 'md', 'lg'] as const

export const VARIANT_CLASSES = {
  primary:
    'bg-brand-primary text-white hover:bg-brand-primary-hover active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed',
  danger:
    'bg-brand-danger text-white hover:bg-brand-danger-hover active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed',
  ghost:
    'bg-transparent text-text-primary hover:bg-bg-elevated active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed',
  outline:
    'bg-transparent border border-border-default text-text-primary hover:bg-bg-elevated active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed',
} satisfies Record<(typeof BUTTON_VARIANTS)[number], string>

export const SIZE_CLASSES = {
  sm: 'h-8 px-3 py-0 text-[11px] rounded-[4px]',
  md: 'h-10 px-5 py-0 text-[15px] rounded-[8px]',
  lg: 'h-12 px-6 py-0 text-[17px] rounded-[8px]',
} satisfies Record<(typeof BUTTON_SIZES)[number], string>

export const BASE_CLASSES =
  'inline-flex items-center justify-center font-semibold transition-all duration-[150ms] cubic-bezier(0.4,0,0.2,1)'
