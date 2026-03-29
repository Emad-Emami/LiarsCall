# Server — API Layer (tRPC + Express)

## Dual Protocol Architecture

The server exposes two communication channels:

1. **Colyseus WebSocket** — real-time game state sync, player actions, chat, reactions.
2. **tRPC over HTTP** — non-realtime operations: room listing, player profiles, avatar catalog, auth tokens.

Never mix these: game actions go through Colyseus messages; CRUD/query operations go through tRPC.

## tRPC Router Structure

```
apps/server/src/trpc/
├── index.ts           ← root appRouter + createContext
├── room.router.ts     ← room listing, creation, join tokens
├── player.router.ts   ← player profiles, stats
├── avatar.router.ts   ← avatar catalog, purchases
└── livekit.router.ts  ← LiveKit token generation
```

## Router Naming

- Router files: `camelCase + .router.ts` → `room.router.ts`
- Router exports: `camelCase + Router` → `roomRouter`
- Procedures: `camelCase` verbs → `list`, `getById`, `create`, `update`

## Pattern

```ts
import { router, publicProcedure, protectedProcedure } from './trpc'
import { z } from 'zod'

export const roomRouter = router({
  list: publicProcedure.query(async () => {
    // Return public rooms
  }),
  create: protectedProcedure
    .input(z.object({ mode: z.enum(['russian-roulette', 'liars-dice', 'bluff-card']) }))
    .mutation(async ({ input, ctx }) => {
      // Create room and return join info
    }),
})
```

## Validation

- Use Zod schemas for all tRPC inputs — never trust client data.
- Define Zod schemas in the router file or a co-located `*.schema.ts` file.
- Validate game constants against shared package values:

```ts
import { GAME_CONSTANTS } from '@liars-call/shared'

const createRoomInput = z.object({
  maxPlayers: z.number().min(GAME_CONSTANTS.MIN_PLAYERS).max(GAME_CONSTANTS.MAX_PLAYERS),
  turnTimer: z.number().min(10).max(300).nullable(),
})
```

## Error Handling

- Use tRPC's `TRPCError` with appropriate codes (`NOT_FOUND`, `UNAUTHORIZED`, `BAD_REQUEST`).
- Never expose internal errors, stack traces, or Redis connection details to the client.

## Express Routes

Keep Express routes minimal — only for:

- `/health` — health check endpoint
- `/colyseus` — Colyseus monitor (dev only)

All other HTTP endpoints go through tRPC.

## LiveKit Token Generation

LiveKit tokens are generated server-side and returned to clients via tRPC:

```ts
// Never expose LiveKit API key/secret to the client
// Always generate tokens server-side with appropriate grants
import { AccessToken } from 'livekit-server-sdk'
```
