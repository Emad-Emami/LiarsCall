import type { Metadata } from 'next'
import { Inter, Syne, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Liars Call — Bluffing Game with Live Avatars",
  description:
    "Online multiplayer bluffing card game with live face-tracked avatars. Play Russian Roulette with friends — no download required.",
  openGraph: {
    title: "Liars Call",
    description: "Bluffing card game with live face-tracked avatars",
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${syne.variable} ${jetbrainsMono.variable} bg-bg-base text-text-primary font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
