import { Schema, MapSchema, ArraySchema, type } from '@colyseus/schema'
import type { GamePhase } from '@liars-call/shared'

export class CylinderState extends Schema {
  @type('uint8') chambers = 6
  @type('uint8') loadedChambers = 1
  @type('uint8') currentPosition = 0
  @type(['uint8']) firedPositions = new ArraySchema<number>()
}

export class PlayerState extends Schema {
  @type('string') id = ''
  @type('string') displayName = ''
  @type('string') avatarId = 'default'
  @type('boolean') isConnected = true
  @type('boolean') isEliminated = false
  @type('boolean') isHost = false
  @type('uint8') cardsInHand = 0
  @type(CylinderState) cylinder = new CylinderState()
}

export class RussianRouletteState extends Schema {
  @type('string') phase: GamePhase = 'lobby'
  @type({ map: PlayerState }) players = new MapSchema<PlayerState>()
  @type('string') currentPlayerId = ''
  @type('uint8') roundNumber = 0
  @type('boolean') isPrivate = false
  @type('uint8') turnTimerSeconds = 60
  @type('string') winnerId = ''

  addPlayer(sessionId: string, opts: { displayName: string; avatarId: string }): PlayerState {
    const player = new PlayerState()
    player.id = sessionId
    player.displayName = opts.displayName
    player.avatarId = opts.avatarId
    player.isHost = this.players.size === 0

    this.players.set(sessionId, player)
    return player
  }

  removePlayer(sessionId: string): void {
    this.players.delete(sessionId)
  }

  setPlayerConnected(sessionId: string, connected: boolean): void {
    const player = this.players.get(sessionId)
    if (player) player.isConnected = connected
  }

  isPlayerTurn(sessionId: string): boolean {
    return this.currentPlayerId === sessionId && this.phase === 'playing'
  }

  canCallBluff(sessionId: string): boolean {
    return this.phase === 'playing' && this.currentPlayerId !== sessionId
  }

  spinCylinder(sessionId: string): void {
    const player = this.players.get(sessionId)
    if (!player) return
    player.cylinder.currentPosition = Math.floor(Math.random() * player.cylinder.chambers)
  }
}
