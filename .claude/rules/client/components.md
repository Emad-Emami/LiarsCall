# Client — UI Component Rules

## UI Package Import Rule

**Never** import raw HTML elements with inline styling when a component exists in `@liars-call/ui`.
**Always** import from `@liars-call/ui` for shared components:

```tsx
// WRONG
<button className="bg-blue-500 text-white px-4 py-2 rounded">Play</button>

// CORRECT
import { Button } from '@liars-call/ui'
<Button variant="primary">Play</Button>
```

## No Constants or Helpers in Component Files

Never define constants or helper functions directly in a `.tsx` implementation file:

- Constants → co-located `*.constants.ts`
- Helper/utility functions → co-located `*.helpers.ts` or `@/lib/`
- Type definitions → co-located `*.types.ts`

```tsx
// WRONG — constant in component file
const MAX_CHAT_LENGTH = 200

// CORRECT — import from constants
import { GAME_CONSTANTS } from '@liars-call/shared'
// use GAME_CONSTANTS.MAX_CHAT_MESSAGE_LENGTH
```

## Component Folder Structure

**Every component gets its own folder** — no exceptions. Even small components like `Button` have prop types and constants that belong in separate files.

```
ComponentName/
├── index.ts                          ← barrel re-export
├── ComponentName.tsx                 ← implementation only — no inline types or constants
├── ComponentName.types.ts            ← prop types (always required)
├── ComponentName.constants.ts        ← (optional) component-specific constants
├── ComponentName.helpers.ts          ← (optional) pure utility functions
├── ComponentName.context.ts          ← (optional) React context for this component
├── ComponentName.hooks.ts            ← (optional) single hook for this component
├── hooks/                            ← (optional) multiple hooks — one file per hook
│   └── useComponentName.ts
├── tests/                            ← (optional) tests
│   └── ComponentName.test.tsx
└── components/                       ← (optional) sub-components
    └── SubComponent.tsx
```

- `index.ts` is a barrel that re-exports only the public API (the component function and its props type).
- `ComponentName.tsx` must contain **only** the component implementation — import types from `.types.ts` and constants from `.constants.ts`.
- Tests always live in `./ComponentName/tests/ComponentName.test.tsx` — never as a flat sibling file.
- If the component needs one hook, co-locate it as `ComponentName.hooks.ts`.
- If the component needs multiple hooks, put each in `./ComponentName/hooks/useHookName.ts`.

## Tailwind CSS Rules

- Use Tailwind utility classes for all styling — no inline `style` props except for dynamic values that can't be expressed as utilities.
- Use the project's design tokens (defined in `packages/ui/src/tokens/`) for colors, spacing, and typography.
- Custom Tailwind classes should map to design tokens in `tailwind.config.ts`.
- Prefer semantic color classes from the token system (`bg-bg-base`, `text-text-primary`) over raw Tailwind colors (`bg-gray-900`, `text-white`).

```tsx
// WRONG — raw Tailwind colors bypass the design system
<div className="bg-gray-900 text-white">

// CORRECT — semantic token-based classes
<div className="bg-bg-base text-text-primary">
```

## Component Implementation Patterns

### Naming

- Component exports: PascalCase named exports (`export function PlayerTile`)
- Next.js pages: `export default function` (required by App Router)
- Props type: `ComponentNameProps`

### Composition

- Prefer composition over prop drilling — use React context or Zustand for deeply shared state.
- Keep components focused — a component should do one thing well.
- Extract game logic into hooks; keep components as render-only as possible.

### Performance

- Memoize expensive renders with `React.memo` for components that re-render on every frame (avatar tiles).
- Use `useCallback` for handlers passed to memoized children.
- Avatar rendering components are hot paths — profile before adding unnecessary abstractions.
