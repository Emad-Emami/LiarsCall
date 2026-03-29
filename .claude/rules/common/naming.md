# Naming Conventions

## Files & Folders

| Artefact              | Convention                    | Example                              |
| --------------------- | ----------------------------- | ------------------------------------ |
| React component file  | PascalCase                    | `PlayerTile.tsx`                     |
| Component folder      | PascalCase                    | `PlayerTile/`, `GameBoard/`          |
| Non-component TS file | camelCase                     | `game.store.ts`, `livekit.ts`        |
| Test file             | in `tests/` subfolder         | `PlayerTile/tests/PlayerTile.test.tsx` |
| Hook file             | camelCase, `use` prefix       | `useGameStore.ts`                    |
| Constant file         | camelCase                     | `game.constants.ts`                  |
| Types file            | same name + `.types`          | `game.types.ts`, `avatar.types.ts`   |
| Colyseus room         | PascalCase                    | `RussianRoulette.ts`                 |
| Colyseus schema       | PascalCase + `State` suffix   | `RussianRouletteState.ts`            |
| Next.js pages         | lowercase (App Router)        | `page.tsx`, `layout.tsx`             |
| Next.js route groups  | parentheses                   | `(auth)/login/page.tsx`              |

## Identifiers

| Construct           | Convention                        | Example                            |
| ------------------- | --------------------------------- | ---------------------------------- |
| React component     | PascalCase                        | `export function PlayerTile`       |
| Hooks               | camelCase, `use` prefix           | `useGameStore`, `useFaceTracker`   |
| Types               | PascalCase                        | `GamePhase`, `PlayerStats`         |
| Constants (value)   | SCREAMING_SNAKE_CASE              | `MAX_PLAYERS`, `TURN_TIMER_DEFAULT`|
| Colyseus room class | PascalCase + `Room` suffix        | `RussianRouletteRoom`              |
| Colyseus schema     | PascalCase + `State` suffix       | `RussianRouletteState`             |
| Zustand store hook  | `use` + PascalCase + `Store`      | `useGameStore`                     |
| tRPC router          | camelCase + `Router` suffix       | `gameRouter`, `roomRouter`         |
| Message handlers    | `handle` + PascalCase             | `handlePlayCard`, `handleCallBluff`|

## Booleans

Prefix with `is`, `has`, `can`, `should`: `isConnected`, `isEliminated`, `hasPermission`, `canCallBluff`.

## Event Handlers & Messages

- Prop callbacks: `on` prefix → `onBluffCalled`, `onPlayerJoined`
- Handler implementations: `handle` prefix → `handleBluffCalled`, `handlePlayerJoined`
- Colyseus message types: snake_case strings → `'play_card'`, `'call_bluff'`, `'spin_cylinder'`
- Game event types: snake_case strings → `'game_started'`, `'player_eliminated'`
