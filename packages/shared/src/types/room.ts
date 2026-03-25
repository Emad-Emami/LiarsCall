import type { GameMode, GamePhase } from './game'

export interface Room {
  id: string
  code: string // short invite code e.g. "ABC-123"
  hostId: string
  phase: GamePhase
  mode: GameMode
  maxPlayers: number
  playerCount: number
  isPrivate: boolean
  createdAt: string
}

export interface RoomSettings {
  mode: GameMode
  maxPlayers: number
  turnTimerSeconds: number | null
  isPrivate: boolean
  password?: string
}

export interface ChatMessage {
  id: string
  playerId: string
  playerName: string
  text: string
  timestamp: number
}

export interface ReactionEvent {
  playerId: string
  emote: string
  timestamp: number
}
