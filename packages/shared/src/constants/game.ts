export const GAME_CONSTANTS = {
  MIN_PLAYERS: 2,
  MAX_PLAYERS: 8,
  DEFAULT_TURN_TIMER_SECONDS: 60,
  RECONNECT_WINDOW_SECONDS: 30,
  CYLINDER_CHAMBERS: 6,
  DEFAULT_LOADED_CHAMBERS: 1,
  ROOM_CODE_LENGTH: 6,
  MAX_CHAT_MESSAGE_LENGTH: 200,
  MAX_DISPLAY_NAME_LENGTH: 20,
} as const

export const AVATAR_STRIP_WIDTH_PX = 240
export const AVATAR_TILE_HEIGHT_PX = 135 // 16:9 at 240px
export const TOOLBAR_HEIGHT_PX = 64

export const REACTION_EMOTES = ['👀', '😂', '😱', '😤', '🤔', '✌️'] as const
export type ReactionEmote = (typeof REACTION_EMOTES)[number]

export const GAME_MODES = {
  'russian-roulette': { name: 'Russian Roulette', minPlayers: 2, maxPlayers: 8 },
  'liars-dice': { name: "Liar's Dice", minPlayers: 2, maxPlayers: 6 },
  'bluff-card': { name: 'Bluff Card', minPlayers: 3, maxPlayers: 8 },
} as const
