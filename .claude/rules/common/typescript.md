# TypeScript Rules

## Strictness

- `strict: true` is enabled everywhere. Never disable it.
- `noUncheckedIndexedAccess: true` is enabled — always handle `undefined` when indexing arrays/objects.
- `exactOptionalPropertyTypes: true` is enabled — never assign `undefined` to optional properties.
- Never use `any`. Use `unknown` + narrowing, or proper generics. ESLint enforces `@typescript-eslint/no-explicit-any`.
- Never use non-null assertion `!` unless the nullability is logically impossible and a comment explains why.

## Type Imports

- Always use `import type` for type-only imports. ESLint enforces `@typescript-eslint/consistent-type-imports`.
- Unused variables with `_` prefix are allowed (`argsIgnorePattern: "^_"`).

```ts
// WRONG
import { GamePhase } from '@liars-call/shared'

// CORRECT
import type { GamePhase } from '@liars-call/shared'
```

## Types vs Interfaces

- Always use `type` for all type definitions across the monorepo — shared package, web, and server.
- Never use `interface` — `type` aliases are consistent, composable, and work everywhere `interface` does.
- Never define types inline in `.tsx` implementation files — extract to a co-located `.types.ts` file when the type is used across multiple files.

## Functions & Components

- Prefer named exports over default exports (exception: Next.js page/layout files which require `export default`).
- Arrow functions for callbacks; named `function` declarations for top-level hooks and components.
- Explicitly annotate return types for public hooks and exported service functions.

## Constants Pattern

**Always** define string literal unions as `as const` arrays — never write `type Foo = 'a' | 'b' | 'c'` directly. This applies everywhere: shared constants, component constants, server constants.

### Strict file responsibility

Each file type has exactly one responsibility — never mix them:

| File | Only contains |
| ---- | ------------- |
| `*.constants.ts` | `const` declarations — no `type` exports |
| `*.types.ts` | `type` declarations — no `const` exports |
| `*.helpers.ts` | pure functions — no `type` or `const` exports |
| `*.context.ts` | React context — no `const` or standalone `type` exports |
| `*.hooks.ts` | React hooks — no `const` or standalone `type` exports |

### Pattern

The `as const` array lives in `.constants.ts`. The derived type lives in `.types.ts`, using `import type` + `typeof` to reference the array:

```ts
// WRONG — type alias exported from a constants file
// Button.constants.ts
export type ButtonVariant = (typeof BUTTON_VARIANTS)[number]  // ← no types in constants

// WRONG — inline string literal union instead of as const
// Button.types.ts
export type ButtonVariant = 'primary' | 'danger' | 'ghost' | 'outline'

// CORRECT — Button.constants.ts (only constants)
export const BUTTON_VARIANTS = ['primary', 'danger', 'ghost', 'outline'] as const

// CORRECT — Button.types.ts (only types)
import type { BUTTON_VARIANTS } from './Button.constants'
export type ButtonVariant = (typeof BUTTON_VARIANTS)[number]
```

When a constants file needs exhaustiveness on a record keyed by a variant, use `satisfies` with an inline `typeof` — no import from the types file needed, no circular dependency:

```ts
// Button.constants.ts
export const VARIANT_CLASSES = {
  primary: '...',
  danger: '...',
  ghost: '...',
  outline: '...',
} satisfies Record<(typeof BUTTON_VARIANTS)[number], string>
```

## Generics

- Name generic parameters descriptively when they carry meaning (`TMessage`, `TState`), single letter `T` only for trivial cases.

## Verification — Check After Every Change

After editing any `.ts` / `.tsx` file, verify TypeScript compiles cleanly:

```bash
# Whole monorepo
pnpm typecheck

# Individual package
pnpm --filter @liars-call/web typecheck
pnpm --filter @liars-call/server typecheck
```

Fix all errors before moving on. Never leave a file with TypeScript errors.
