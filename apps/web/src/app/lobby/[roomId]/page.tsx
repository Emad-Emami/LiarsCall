import type { Metadata } from 'next'

interface Props {
  params: { roomId: string }
}

export function generateMetadata({ params }: Props): Metadata {
  return { title: `Room ${params.roomId} — Liars Call` }
}

export default function LobbyPage({ params }: Props) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center justify-between border-b border-border-default bg-bg-surface px-6 py-3">
        <span className="font-display text-md font-bold text-text-primary">Liars Call</span>
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-bg-elevated px-3 py-1 font-mono text-sm text-text-secondary">
            Room: {params.roomId}
          </span>
        </div>
      </header>

      <div className="flex flex-1 gap-6 p-6">
        {/* Video tiles grid (pre-game) */}
        <div className="flex-1 rounded-xl border border-border-default bg-bg-surface p-4">
          <p className="text-text-secondary text-sm text-center">Waiting for players…</p>
        </div>

        {/* Room settings sidebar */}
        <aside className="w-72 flex flex-col gap-4 rounded-xl border border-border-default bg-bg-surface p-4">
          <h2 className="font-semibold text-text-primary">Room Settings</h2>
          <div className="flex flex-col gap-3 text-sm text-text-secondary">
            <div>Game mode: Russian Roulette</div>
            <div>Max players: 6</div>
            <div>Turn timer: 60s</div>
          </div>
          <div className="mt-auto">
            <button className="w-full rounded-lg bg-brand-primary py-3 text-sm font-bold text-white hover:bg-brand-primary-hover transition-colors duration-fast">
              Start Game
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
