import type {
  GAME_PHASES,
  GAME_MODES,
  CARD_VALUES,
  GAME_EVENT_TYPES,
  ROULETTE_ACTION_TYPES,
} from '../constants/game'

export type GamePhase = (typeof GAME_PHASES)[number]

export type GameMode = keyof typeof GAME_MODES

export type GameSettings = {
  mode: GameMode
  maxPlayers: number
  minPlayers: number
  turnTimerSeconds: number | null
  rounds: number | null
  isPrivate: boolean
}

export type CardValue = (typeof CARD_VALUES)[number]

export type CardPlay = {
  playerId: string
  claimedValue: CardValue
  count: number
  timestamp: number
}

export type RouletteActionType = (typeof ROULETTE_ACTION_TYPES)[number]

export type RussianRouletteAction = {
  type: RouletteActionType
  playerId: string
  payload?: CardPlay
}

export type CylinderState = {
  chambers: number
  loadedChambers: number
  currentPosition: number
  firedPositions: number[]
}

export type RoundResult = {
  roundNumber: number
  eliminatedPlayerId: string | null
  calledBluff: boolean
  bluffCallerId: string | null
  wasActualBluff: boolean
}

export type GameEventType = (typeof GAME_EVENT_TYPES)[number]

export type GameEvent = {
  type: GameEventType
  payload: Record<string, unknown>
  timestamp: number
}
