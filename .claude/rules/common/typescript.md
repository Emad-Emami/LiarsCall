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

- Shared package (`@liars-call/shared`) uses `interface` for exported data shapes — this is intentional for declaration merging with Colyseus schemas.
- Application code (apps/web, apps/server) should prefer `type` for local type aliases.
- Never define types inline in `.tsx` implementation files — extract to a co-located `.types.ts` file when the type is used across multiple files.

## Functions & Components

- Prefer named exports over default exports (exception: Next.js page/layout files which require `export default`).
- Arrow functions for callbacks; named `function` declarations for top-level hooks and components.
- Explicitly annotate return types for public hooks and exported service functions.

## Constants Pattern

When defining string literal unions, prefer `as const` arrays and derive the type:

```ts
// constants/game.ts
export const REACTION_EMOTES = ['👀', '😂', '😱', '😤', '🤔', '✌️'] as const

// Derive the type
export type ReactionEmote = (typeof REACTION_EMOTES)[number]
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
