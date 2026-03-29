# Shared Package (`@liars-call/shared`)

## Purpose

Single source of truth for types, constants, and contracts shared between the web client and game server. Both apps depend on this package — changes here affect both sides.

## Structure

```
packages/shared/src/
├── index.ts               ← barrel re-export (everything goes through here)
├── types/
│   ├── game.ts            ← GamePhase, GameMode, CardPlay, RoundResult, etc.
│   ├── player.ts          ← Player, PlayerStats, PlayerProfile
│   ├── avatar.ts          ← AvatarCategory, AvatarCatalogItem, FaceLandmarks, BlendShapes
│   └── room.ts            ← Room, RoomSettings, ChatMessage, ReactionEvent
└── constants/
    └── game.ts            ← GAME_CONSTANTS, GAME_MODES, REACTION_EMOTES, layout constants
```

## Rules

### Every export goes through the barrel

All types and constants must be re-exported from `index.ts`. Consumers import from the package root, never from deep paths:

```ts
// WRONG
import type { GamePhase } from '@liars-call/shared/src/types/game'

// CORRECT
import type { GamePhase } from '@liars-call/shared'
```

### Types mirror the domain model

Organize types by domain entity (game, player, avatar, room) — not by technical concern.

### Constants are the single source of truth

Game limits, layout dimensions, and message constraints must be defined here and referenced by both apps:

```ts
// WRONG — duplicating a constant in the server
const MAX_PLAYERS = 8

// CORRECT — import from shared
import { GAME_CONSTANTS } from '@liars-call/shared'
// use GAME_CONSTANTS.MAX_PLAYERS
```

### Use `as const` for enum-like constants

```ts
export const REACTION_EMOTES = ['👀', '😂', '😱', '😤', '🤔', '✌️'] as const
export type ReactionEmote = (typeof REACTION_EMOTES)[number]
```

### Interface vs Type

This package uses `interface` for data shapes (allows declaration merging for Colyseus schema interop). This is the one place where `interface` is preferred over `type`.

### Backward compatibility

Changes to shared types can break both apps simultaneously. When modifying existing types:
- Add new optional fields rather than changing existing ones.
- If a breaking change is necessary, update both apps in the same commit.
- Run `pnpm typecheck` to verify both apps compile after any change.
