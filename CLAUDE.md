# Liars Call

## Project Overview

Online multiplayer bluffing card game with live face-tracked avatars. Monorepo with two apps and three internal packages:

- `apps/web` — Next.js web client (`@liars-call/web`)
- `apps/server` — Colyseus game server (`@liars-call/server`)
- `packages/shared` — Shared types & constants (`@liars-call/shared`)
- `packages/avatar` — Face tracking & 3D avatar rendering (`@liars-call/avatar`)
- `packages/ui` — UI component library with design tokens (`@liars-call/ui`)

## Tech Stack

| Layer              | Technology                                        |
| ------------------ | ------------------------------------------------- |
| Client framework   | Next.js 14 (App Router) + React 18 + TypeScript   |
| Styling            | Tailwind CSS 3.4 + custom design tokens           |
| Client state       | Zustand 4.5                                       |
| Auth               | NextAuth 5 (Google, Facebook SSO)                 |
| Real-time comms    | LiveKit (video/audio) + Colyseus (game state)     |
| 3D rendering       | Three.js 0.168 + GLTFLoader                       |
| 2D rendering       | Pixi.js 8.3                                       |
| Face tracking      | MediaPipe FaceLandmarker                           |
| Game server        | Colyseus 0.15 + Express 4                         |
| API layer          | tRPC 11                                           |
| Session store      | Redis (ioredis 5.4)                               |
| Build              | Turbo 2.3 + pnpm 9                                |
| Type checking      | TypeScript 5.5 (strict + noUncheckedIndexedAccess) |
| Formatting         | Prettier (no semi, single quotes, 100 width)       |
| Linting            | ESLint + @typescript-eslint (type-checked)         |

## Common Rules (apply everywhere)

@.claude/rules/common/naming.md

@.claude/rules/common/typescript.md

@.claude/rules/common/imports.md

## Server Rules (`apps/server`)

@.claude/rules/server/colyseus.md

@.claude/rules/server/api.md

@.claude/rules/server/auth.md

## Client Rules (`apps/web`)

@.claude/rules/client/components.md

@.claude/rules/client/routing.md

@.claude/rules/client/state.md

@.claude/rules/client/design.md

## Package Rules

@.claude/rules/packages/shared.md

@.claude/rules/packages/avatar.md

## Quick Reference

### Workspace Packages

| Package              | Alias                  | Path                   |
| -------------------- | ---------------------- | ---------------------- |
| Web client           | `@liars-call/web`      | `apps/web`             |
| Game server          | `@liars-call/server`   | `apps/server`          |
| Shared types         | `@liars-call/shared`   | `packages/shared`      |
| Avatar system        | `@liars-call/avatar`   | `packages/avatar`      |
| UI components        | `@liars-call/ui`       | `packages/ui`          |

### Path Aliases (web)

Next.js `@/` alias resolves to `apps/web/src/`.

### Dev Commands

```bash
pnpm dev              # Start all apps in parallel (Turbo)
pnpm build            # Build all packages + apps
pnpm typecheck        # Run tsc --noEmit across all packages
pnpm lint             # Lint all packages
pnpm format           # Prettier format all files
```

### Server Health Check

```
GET /health → { status: 'ok', timestamp: '...' }
```

### Game Modes

| Mode               | Players | Room Type          |
| ------------------ | ------- | ------------------ |
| Russian Roulette   | 2–8     | `russian-roulette` |
| Liar's Dice        | 2–6     | `liars-dice`       |
| Bluff Card         | 3–8     | `bluff-card`       |
