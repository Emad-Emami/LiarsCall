import NextAuth, { type NextAuthConfig } from 'next-auth'
import Google from 'next-auth/providers/google'
import Facebook from 'next-auth/providers/facebook'

const config: NextAuthConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!, // required — NextAuth throws at startup if missing
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!, // required — NextAuth throws at startup if missing
    }),
    Facebook({
      clientId: process.env.FACEBOOK_CLIENT_ID!, // required — NextAuth throws at startup if missing
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!, // required — NextAuth throws at startup if missing
    }),
  ],
  session: { strategy: 'jwt' },
  callbacks: {
    jwt({ token, user }) {
      if (user) token.id = user.id
      return token
    },
    session({ session, token }) {
      if (token.id) session.user.id = token.id as string
      return session
    },
  },
}

export const { handlers, auth, signIn, signOut } = NextAuth(config)
