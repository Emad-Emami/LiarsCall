import type { CylinderState } from './game'
import type { AvatarCategory } from './avatar'

export type Player = {
  id: string
  displayName: string
  avatarId: string
  avatarCategory: AvatarCategory
  isConnected: boolean
  isEliminated: boolean
  isHost: boolean
  cardsInHand: number
  cylinder: CylinderState
  stats: PlayerStats
}

export type PlayerStats = {
  gamesPlayed: number
  gamesWon: number
  bluffsCalled: number
  bluffsSucceeded: number
  bluffsCaught: number
  survivedPulls: number
}

export type PlayerProfile = {
  id: string
  displayName: string
  bio: string | null
  selectedAvatarId: string
  ownedAvatarIds: string[]
  stats: PlayerStats
  createdAt: string
}
