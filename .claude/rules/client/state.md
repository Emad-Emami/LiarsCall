# Client — State Management

## State Categories

The app has three distinct state layers — never mix them:

| Layer              | Tool                  | Use for                                             |
| ------------------ | --------------------- | --------------------------------------------------- |
| Game state (sync)  | Colyseus room state   | Authoritative game state synced from server          |
| Client-side state  | Zustand               | Local UI state, derived game state, user preferences |
| Server data (HTTP) | tRPC + React Query    | Player profiles, room listings, avatar catalog       |

## Zustand Store Rules

### File Location & Naming

Stores live in `apps/web/src/lib/store/`:

```
apps/web/src/lib/store/
├── game.store.ts      ← current game session state
├── ui.store.ts        ← UI state (modals, panels, sidebar)
├── avatar.store.ts    ← local avatar/tracking preferences
```

### Pattern

```ts
import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import type { GamePhase, Player } from '@liars-call/shared'

interface GameState {
  // State
  phase: GamePhase
  players: Player[]
  localPlayerId: string | null

  // Actions
  setPhase: (phase: GamePhase) => void
  setPlayers: (players: Player[]) => void
  reset: () => void
}

const initialState = { /* ... */ }

export const useGameStore = create<GameState>()(
  subscribeWithSelector((set) => ({
    ...initialState,
    setPhase: (phase) => set({ phase }),
    // ...
  })),
)
```

### Rules

- **One store per concern** — don't put UI state in the game store.
- Always define `initialState` as a separate object and use it in `reset()`.
- Use `subscribeWithSelector` middleware when you need fine-grained subscriptions.
- Export a single `useXxxStore` hook per store — named exports, never default.
- Type the full store interface including actions — never use `any`.
- Never store Colyseus `Room` or `Client` instances in Zustand — keep references in a React ref or module-level variable.

### Selector Pattern

Always use selectors to avoid unnecessary re-renders:

```ts
// WRONG — subscribes to entire store, re-renders on any change
const state = useGameStore()

// CORRECT — subscribes only to what's needed
const phase = useGameStore((s) => s.phase)
const players = useGameStore((s) => s.players)
```

## Colyseus → Zustand Sync

Sync Colyseus room state into Zustand via room state change listeners:

```ts
room.onStateChange((state) => {
  useGameStore.getState().setPhase(state.phase)
  useGameStore.getState().setPlayers(Array.from(state.players.values()))
})
```

- The Colyseus room is the **source of truth** for game state.
- Zustand is a local read cache — never mutate game state from Zustand; always send Colyseus messages.
- Encapsulate sync logic in a custom hook: `useRoomSync(room)`.

## tRPC Client Queries

For non-realtime data (profiles, catalog, room list), use tRPC with React Query:

```ts
// WRONG — manual fetch
const [rooms, setRooms] = useState([])
useEffect(() => { fetch('/api/rooms').then(...) }, [])

// CORRECT — tRPC hook
const { data: rooms } = trpc.room.list.useQuery()
```

- Never use `useEffect` + `fetch` for data fetching.
- Never call `fetch` or `axios` directly from components — always go through tRPC.
