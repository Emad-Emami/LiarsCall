import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import type { GamePhase, Player, GameSettings } from '@liars-call/shared'

interface GameState {
  phase: GamePhase
  players: Player[]
  currentPlayerId: string | null
  localPlayerId: string | null
  settings: GameSettings | null
  roundNumber: number

  // Actions
  setPhase: (phase: GamePhase) => void
  setPlayers: (players: Player[]) => void
  setCurrentPlayer: (id: string | null) => void
  setLocalPlayer: (id: string) => void
  updatePlayer: (id: string, updates: Partial<Player>) => void
  reset: () => void
}

const initialState = {
  phase: 'lobby' as GamePhase,
  players: [],
  currentPlayerId: null,
  localPlayerId: null,
  settings: null,
  roundNumber: 0,
}

export const useGameStore = create<GameState>()(
  subscribeWithSelector((set) => ({
    ...initialState,
    setPhase: (phase) => set({ phase }),
    setPlayers: (players) => set({ players }),
    setCurrentPlayer: (currentPlayerId) => set({ currentPlayerId }),
    setLocalPlayer: (localPlayerId) => set({ localPlayerId }),
    updatePlayer: (id, updates) =>
      set((state) => ({
        players: state.players.map((p) => (p.id === id ? { ...p, ...updates } : p)),
      })),
    reset: () => set(initialState),
  })),
)
