import type { Metadata } from 'next'

interface Props {
  params: { roomId: string }
}

export function generateMetadata({ params }: Props): Metadata {
  return { title: `Game ${params.roomId} — Liars Call` }
}

export default function GamePage({ params: _params }: Props) {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg-base">
      {/* Main game area + right avatar strip */}
      <div className="flex flex-1 overflow-hidden">
        {/* Game table area */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 gap-4">
          {/* Pixi.js game canvas mounts here */}
          <div
            id="game-canvas-container"
            className="w-full max-w-2xl aspect-video rounded-xl border border-border-default bg-bg-surface flex items-center justify-center"
          >
            <span className="text-text-secondary text-sm">Game Table</span>
          </div>

          {/* Player hand */}
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-20 w-14 rounded-md border border-border-default bg-bg-elevated flex items-center justify-center text-text-secondary text-xs"
              >
                Card
              </div>
            ))}
          </div>
        </main>

        {/* Right avatar strip — 240px, Zoom-style */}
        <aside className="w-60 flex flex-col gap-2 border-l border-border-default bg-bg-surface p-2 overflow-y-auto">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-full aspect-video rounded-lg border border-border-default bg-bg-elevated flex items-center justify-center"
            >
              <span className="text-text-secondary text-xs">Player {i}</span>
            </div>
          ))}
          {/* Self-view pinned at bottom */}
          <div className="mt-auto w-full aspect-video rounded-lg border border-brand-primary bg-bg-elevated flex items-center justify-center">
            <span className="text-text-secondary text-xs">You</span>
          </div>
        </aside>
      </div>

      {/* Bottom toolbar — Zoom-style, 64px */}
      <footer className="h-16 flex items-center justify-between border-t border-border-default bg-bg-surface px-6 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <button className="flex flex-col items-center gap-0.5 rounded-md px-3 py-1.5 hover:bg-bg-elevated transition-colors">
            <span className="text-base">🎤</span>
            <span className="text-xs text-text-secondary">Mute</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 rounded-md px-3 py-1.5 hover:bg-bg-elevated transition-colors">
            <span className="text-base">📷</span>
            <span className="text-xs text-text-secondary">Camera</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 rounded-md px-3 py-1.5 hover:bg-bg-elevated transition-colors">
            <span className="text-base">💬</span>
            <span className="text-xs text-text-secondary">Chat</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 rounded-md px-3 py-1.5 hover:bg-bg-elevated transition-colors">
            <span className="text-base">👥</span>
            <span className="text-xs text-text-secondary">Players</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex flex-col items-center gap-0.5 rounded-md px-3 py-1.5 hover:bg-bg-elevated transition-colors">
            <span className="text-base">😂</span>
            <span className="text-xs text-text-secondary">Reactions</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 rounded-md px-3 py-1.5 hover:bg-bg-elevated transition-colors">
            <span className="text-base">🎮</span>
            <span className="text-xs text-text-secondary">Game</span>
          </button>
          <button className="rounded-lg bg-brand-danger px-4 py-1.5 text-xs font-bold text-white hover:bg-brand-danger-hover transition-colors">
            Leave
          </button>
        </div>
      </footer>
    </div>
  )
}
