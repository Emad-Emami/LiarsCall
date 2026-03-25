export type GamePhase = 'lobby' | 'playing' | 'round_end' | 'game_over'

export type GameMode = 'russian-roulette' | 'liars-dice' | 'bluff-card'

export interface GameSettings {
  mode: GameMode
  maxPlayers: number
  minPlayers: number
  turnTimerSeconds: number | null
  rounds: number | null
  isPrivate: boolean
}

export interface CardPlay {
  playerId: string
  claimedValue: CardValue
  count: number
  timestamp: number
}

export type CardValue = 'A' | 'K' | 'Q' | 'J' | '10' | '9' | '8' | '7' | '6'

export interface RussianRouletteAction {
  type: 'play_card' | 'call_bluff' | 'spin_cylinder' | 'pass'
  playerId: string
  payload?: CardPlay
}

export interface CylinderState {
  chambers: number
  loadedChambers: number
  currentPosition: number
  firedPositions: number[]
}

export interface RoundResult {
  roundNumber: number
  eliminatedPlayerId: string | null
  calledBluff: boolean
  bluffCallerId: string | null
  wasActualBluff: boolean
}

export interface GameEvent {
  type: GameEventType
  payload: Record<string, unknown>
  timestamp: number
}

export type GameEventType =
  | 'game_started'
  | 'turn_started'
  | 'card_played'
  | 'bluff_called'
  | 'cylinder_spun'
  | 'player_eliminated'
  | 'round_ended'
  | 'game_over'
