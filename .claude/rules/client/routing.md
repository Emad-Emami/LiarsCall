# Client — Routing (Next.js App Router)

## Route Structure

The web app uses Next.js 14 App Router. Pages live under `apps/web/src/app/`:

```
apps/web/src/app/
├── layout.tsx                    ← root layout (fonts, global styles, providers)
├── page.tsx                      ← home / landing page
├── (auth)/
│   └── login/
│       └── page.tsx              ← login page
├── lobby/
│   └── [roomId]/
│       └── page.tsx              ← pre-game lobby
├── game/
│   └── [roomId]/
│       └── page.tsx              ← in-game view
└── api/
    └── auth/
        └── [...nextauth]/
            └── route.ts          ← NextAuth API route
```

## Route Rules

- **App Router only** — do not use the Pages Router.
- Dynamic segments use bracket notation: `[roomId]`.
- Route groups use parentheses for layout organization without affecting the URL: `(auth)/`.
- Server Components by default — add `'use client'` only when the component needs browser APIs, hooks, or event handlers.

## Route Constants

Define route paths as constants to keep them DRY:

```ts
// @/lib/routes.ts
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  LOBBY: (roomId: string) => `/lobby/${roomId}`,
  GAME: (roomId: string) => `/game/${roomId}`,
} as const
```

Import these constants instead of hardcoding path strings in `Link` or `router.push`.

## Dynamic Route Params

```tsx
// apps/web/src/app/game/[roomId]/page.tsx
export default function GamePage({ params }: { params: { roomId: string } }) {
  const { roomId } = params
  // Use roomId to connect to Colyseus room
}
```

## Navigation

- Use `<Link>` from `next/link` for declarative navigation.
- Use `useRouter` from `next/navigation` for programmatic navigation.
- Never use `window.location` for client-side navigation.

```tsx
import Link from 'next/link'
import { ROUTES } from '@/lib/routes'

<Link href={ROUTES.LOBBY(room.id)}>Join Lobby</Link>
```

## Server vs Client Components

| Use Server Components for         | Use Client Components for                  |
| --------------------------------- | ------------------------------------------ |
| Static page shells, metadata      | Game UI with real-time state               |
| Data fetching (tRPC server calls) | LiveKit video/audio                        |
| Auth checks (session validation)  | Zustand stores, Colyseus state listeners   |
| SEO-critical content              | Face tracking, avatar rendering (canvas)   |

## Loading & Error States

- Add `loading.tsx` for route-level loading UI.
- Add `error.tsx` for route-level error boundaries.
- Game pages should show a connection skeleton while joining the Colyseus room.
