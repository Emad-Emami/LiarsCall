# Server — Colyseus Room Architecture

## Room Structure

Each game mode gets its own room class and schema under `apps/server/src/`:

```
apps/server/src/
├── index.ts                          ← Express + Colyseus bootstrap
├── rooms/
│   ├── RussianRoulette.ts            ← Room class (lifecycle + message handlers)
│   ├── LiarsDice.ts                  ← (future)
│   └── BluffCard.ts                  ← (future)
├── schemas/
│   ├── RussianRouletteState.ts       ← Colyseus Schema (synced state)
│   └── common/                       ← Shared schema fragments
├── lib/
│   └── livekit.ts                    ← LiveKit token generation
└── trpc/                             ← tRPC routers (HTTP API layer)
```

## Room Class Template

```ts
import { Room } from 'colyseus'
import type { Client } from 'colyseus'
import { RussianRouletteState } from '../schemas/RussianRouletteState'
import type { RussianRouletteAction } from '@liars-call/shared'

export class RussianRouletteRoom extends Room<RussianRouletteState> {
  override maxClients = 8

  override onCreate(options: RoomOptions) { /* ... */ }
  override onJoin(client: Client, options: JoinOptions) { /* ... */ }
  override onLeave(client: Client, consented: boolean) { /* ... */ }
  override onDispose() { /* ... */ }

  // Private handlers — prefixed with handle*
  private handlePlayCard(client: Client, action: RussianRouletteAction) { /* ... */ }
  private handleCallBluff(client: Client) { /* ... */ }
}
```

## Room Rules

- **One Room class per game mode.** Do not mix game logic for different modes.
- Room classes are thin lifecycle managers — delegate all state mutations to the Schema class.
- All message handlers are private methods prefixed with `handle`.
- Register handlers in `onCreate` via `this.onMessage('message_type', handler)`.
- Message type strings use snake_case: `'play_card'`, `'call_bluff'`, `'spin_cylinder'`, `'chat'`, `'reaction'`.

## Schema Rules

- Schemas extend `Schema` from `@colyseus/schema`.
- Use `@type()` decorator for all synced properties.
- Use `MapSchema<PlayerState>` for player collections (keyed by `sessionId`).
- Use `ArraySchema<T>` for ordered collections.
- State mutation methods live on the Schema class, not the Room class:

```ts
// WRONG — mutating state in the Room class
this.state.players.get(id)!.isEliminated = true

// CORRECT — delegate to a method on the Schema
this.state.eliminatePlayer(id)
```

## Reconnection

Always provide a reconnect window for non-consented leaves:

```ts
override onLeave(client: Client, consented: boolean) {
  if (consented) {
    this.state.removePlayer(client.sessionId)
  } else {
    void this.handleReconnection(client)
  }
}

private async handleReconnection(client: Client) {
  try {
    await this.allowReconnection(client, GAME_CONSTANTS.RECONNECT_WINDOW_SECONDS)
    this.state.setPlayerConnected(client.sessionId, true)
  } catch {
    this.state.removePlayer(client.sessionId)
  }
}
```

## Broadcasting

- Use `this.broadcast(type, payload)` for messages to all players.
- Use `this.send(client, type, payload)` for messages to a specific player (e.g. private hand).
- Never send sensitive game state (other players' hidden cards) via broadcast.

## Turn Validation

Always validate it's the acting player's turn before processing any game action:

```ts
private handlePlayCard(client: Client, action: RussianRouletteAction) {
  if (!this.state.isPlayerTurn(client.sessionId)) return
  // proceed with game logic...
}
```

## Room Registration

Register rooms in `index.ts` with their game mode string:

```ts
gameServer.define('russian-roulette', RussianRouletteRoom)
gameServer.define('liars-dice', LiarsDiceRoom)
```

The room type string must match the `GameMode` type from `@liars-call/shared`.
