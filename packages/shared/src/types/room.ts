import type { GameMode, GamePhase } from './game'
import type { REACTION_EMOTES } from '../constants/game'

export type ReactionEmote = (typeof REACTION_EMOTES)[number]

export type Room = {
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

export type RoomSettings = {
  mode: GameMode
  maxPlayers: number
  turnTimerSeconds: number | null
  isPrivate: boolean
  password?: string
}

export type ChatMessage = {
  id: string
  playerId: string
  playerName: string
  text: string
  timestamp: number
}

export type ReactionEvent = {
  playerId: string
  emote: ReactionEmote
  timestamp: number
}
