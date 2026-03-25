export const tokens = {
  color: {
    bg: {
      base: { dark: '#0D0F14', light: '#F4F5F7' },
      surface: { dark: '#161A23', light: '#FFFFFF' },
      elevated: { dark: '#1E2330', light: '#F0F1F5' },
      overlay: { dark: 'rgba(0,0,0,0.72)', light: 'rgba(0,0,0,0.48)' },
    },
    border: {
      default: { dark: '#2A2F3E', light: '#D8DCE6' },
      focus: { dark: '#5B6EF5', light: '#3B4FE0' },
    },
    brand: {
      primary: { dark: '#5B6EF5', light: '#3B4FE0' },
      primaryHover: { dark: '#7080F7', light: '#2D40D4' },
      danger: { dark: '#E84040', light: '#C42828' },
      dangerHover: { dark: '#F05555', light: '#A81F1F' },
      success: { dark: '#2ECC71', light: '#1EA85C' },
      warning: { dark: '#F5A623', light: '#C47D0A' },
      gold: { dark: '#FFD700', light: '#D4A800' },
    },
    text: {
      primary: { dark: '#E8EAF0', light: '#1A1D27' },
      secondary: { dark: '#8B92A8', light: '#5A6178' },
      disabled: { dark: '#3D4357', light: '#BABFCC' },
      inverse: { dark: '#0D0F14', light: '#FFFFFF' },
    },
    avatar: {
      celebrity: { dark: '#A78BFA', light: '#7C3AED' },
      animal: { dark: '#34D399', light: '#059669' },
      politician: { dark: '#60A5FA', light: '#2563EB' },
    },
  },
  font: {
    family: {
      sans: "'Inter', ui-sans-serif, system-ui",
      display: "'Syne', 'Inter', ui-sans-serif",
      mono: "'JetBrains Mono', ui-monospace",
    },
    size: {
      xs: '11px',
      sm: '13px',
      base: '15px',
      md: '17px',
      lg: '22px',
      xl: '30px',
      '2xl': '42px',
    },
    weight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
  },
  space: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    5: '20px',
    6: '24px',
    8: '32px',
    10: '40px',
    12: '48px',
    16: '64px',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    '2xl': '24px',
    full: '9999px',
  },
  shadow: {
    sm: '0 1px 3px rgba(0,0,0,0.4)',
    md: '0 4px 12px rgba(0,0,0,0.5)',
    lg: '0 8px 32px rgba(0,0,0,0.6)',
    glow: {
      primary: '0 0 16px rgba(91,110,245,0.5)',
      danger: '0 0 16px rgba(232,64,64,0.5)',
      gold: '0 0 20px rgba(255,215,0,0.4)',
    },
  },
  motion: {
    duration: {
      instant: '80ms',
      fast: '150ms',
      normal: '250ms',
      slow: '400ms',
      xslow: '600ms',
    },
    easing: {
      standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
      decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
      accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
      spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    },
  },
} as const

export type Tokens = typeof tokens
