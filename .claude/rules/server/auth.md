# Server — Authentication

## Architecture

Authentication uses a split model:

- **Web client auth**: NextAuth 5 (App Router) with Google and Facebook OAuth providers.
- **Game server auth**: JWT tokens issued by the web app, validated by the Colyseus server.

## NextAuth (Web Client)

NextAuth is configured in `apps/web/src/app/api/auth/[...nextauth]/route.ts` and `apps/web/src/lib/auth.ts`.

```ts
// apps/web/src/lib/auth.ts — NextAuth configuration
import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import Facebook from 'next-auth/providers/facebook'
```

### Rules

- Auth config lives in `apps/web/src/lib/auth.ts` — not scattered across route files.
- Session data accessed via `auth()` server-side or `useSession()` client-side.
- Protected pages use middleware or server-side session checks — never rely on client-only guards.
- OAuth secrets (`GOOGLE_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET`, etc.) must come from environment variables — never hardcode.

## Game Server Token Validation

The game server validates JWTs when players connect to Colyseus rooms:

```ts
// Validate JWT in Room.onJoin or via Express middleware
import jwt from 'jsonwebtoken'

// CORRECT — validate before allowing room join
override onJoin(client: Client, options: { token: string; displayName: string }) {
  const payload = jwt.verify(options.token, process.env.JWT_SECRET!)
  // Extract user identity from payload
}
```

### Rules

- Never trust client-provided `playerId` — always derive identity from the validated JWT.
- JWT secret must match between the web app (issuer) and game server (verifier).
- Token expiry should be short-lived (e.g. 1 hour) for game sessions.
- Store the `JWT_SECRET` in environment variables, never in code.

## Environment Variables

Required auth-related env vars (see `.env.example`):

```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
FACEBOOK_CLIENT_ID=...
FACEBOOK_CLIENT_SECRET=...
JWT_SECRET=...
```

Never commit `.env` files. Use `.env.example` as a template.
