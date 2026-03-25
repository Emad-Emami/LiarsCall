import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

const config: Config = {
  content: [
    './src/**/*.{ts,tsx}',
    '../../packages/ui/src/**/*.{ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0D0F14',
          surface: '#161A23',
          elevated: '#1E2330',
        },
        border: {
          default: '#2A2F3E',
          focus: '#5B6EF5',
        },
        brand: {
          primary: '#5B6EF5',
          'primary-hover': '#7080F7',
          danger: '#E84040',
          'danger-hover': '#F05555',
          success: '#2ECC71',
          warning: '#F5A623',
          gold: '#FFD700',
        },
        text: {
          primary: '#E8EAF0',
          secondary: '#8B92A8',
          disabled: '#3D4357',
          inverse: '#0D0F14',
        },
        avatar: {
          celebrity: '#A78BFA',
          animal: '#34D399',
          politician: '#60A5FA',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Syne', 'Inter', 'ui-sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace'],
      },
      fontSize: {
        xs: '11px',
        sm: '13px',
        base: '15px',
        md: '17px',
        lg: '22px',
        xl: '30px',
        '2xl': '42px',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
      },
      boxShadow: {
        sm: '0 1px 3px rgba(0,0,0,0.4)',
        md: '0 4px 12px rgba(0,0,0,0.5)',
        lg: '0 8px 32px rgba(0,0,0,0.6)',
        'glow-primary': '0 0 16px rgba(91,110,245,0.5)',
        'glow-danger': '0 0 16px rgba(232,64,64,0.5)',
        'glow-gold': '0 0 20px rgba(255,215,0,0.4)',
      },
      transitionDuration: {
        instant: '80ms',
        fast: '150ms',
        normal: '250ms',
        slow: '400ms',
        xslow: '600ms',
      },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
        decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
        accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      zIndex: {
        base: '0',
        raised: '10',
        dropdown: '20',
        sticky: '30',
        overlay: '40',
        modal: '50',
        toast: '60',
        tooltip: '70',
      },
    },
  },
  plugins: [typography],
}

export default config
