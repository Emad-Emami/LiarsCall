# Import Rules

## Workspace Package Imports

Always import from workspace packages using their package name — never use relative paths across package boundaries:

```ts
// WRONG — reaching into another package's internals
import type { GamePhase } from '../../packages/shared/src/types/game'

// CORRECT — use the workspace package name
import type { GamePhase } from '@liars-call/shared'
import { FaceTracker } from '@liars-call/avatar'
import { Button } from '@liars-call/ui'
```

## Path Aliases (within `apps/web`)

Next.js configures `@/` → `src/`. Use it for all internal imports within the web app:

```ts
// WRONG — relative import
import { useGameStore } from '../../lib/store/game.store'

// CORRECT — path alias
import { useGameStore } from '@/lib/store/game.store'
```

## Relative Imports (within the same package)

Within a single package (`packages/avatar`, `packages/shared`, `apps/server`), relative imports are acceptable for co-located files:

```ts
// packages/avatar — relative is fine within the package
import type { TrackingResult } from '../types'

// apps/server — relative is fine within the app
import { RussianRouletteState } from '../schemas/RussianRouletteState'
```

## Import Order

Enforce this order (ESLint or manually):

1. Node built-ins (`node:path`, `node:http`)
2. External packages (`react`, `next`, `colyseus`, `three`, `zustand`)
3. Workspace packages (`@liars-call/shared`, `@liars-call/ui`, `@liars-call/avatar`)
4. Internal absolute imports (`@/lib/...`, `@/components/...`)
5. Relative imports (`./`, `../`)
6. Type-only imports (`import type`)

## Re-exports

The shared package barrel (`packages/shared/src/index.ts`) re-exports everything. Import from the package root, not from deep paths:

```ts
// WRONG — deep import into shared package
import type { GamePhase } from '@liars-call/shared/src/types/game'

// CORRECT — import from barrel
import type { GamePhase, Player, Room } from '@liars-call/shared'
```
