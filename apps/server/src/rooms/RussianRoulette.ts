import { Room } from 'colyseus'
import type { Client } from 'colyseus'
import { RussianRouletteState } from '../schemas/RussianRouletteState'
import type { RussianRouletteAction } from '@liars-call/shared'

const MAX_PLAYERS = 8
const TURN_TIMER_DEFAULT = 60 // seconds

export class RussianRouletteRoom extends Room<RussianRouletteState> {
  override maxClients = MAX_PLAYERS

  override onCreate(options: { isPrivate?: boolean; turnTimer?: number }) {
    this.setState(new RussianRouletteState())
    this.state.isPrivate = options.isPrivate ?? false
    this.state.turnTimerSeconds = options.turnTimer ?? TURN_TIMER_DEFAULT

    this.onMessage('play_card', (client, message: RussianRouletteAction) => {
      this.handlePlayCard(client, message)
    })

    this.onMessage('call_bluff', (client) => {
      this.handleCallBluff(client)
    })

    this.onMessage('spin_cylinder', (client) => {
      this.handleSpinCylinder(client)
    })

    this.onMessage('chat', (client, message: { text: string }) => {
      this.broadcast('chat', {
        playerId: client.sessionId,
        text: message.text.slice(0, 200),
        timestamp: Date.now(),
      })
    })

    this.onMessage('reaction', (client, message: { emote: string }) => {
      this.broadcast('reaction', {
        playerId: client.sessionId,
        emote: message.emote,
      })
    })
  }

  override onJoin(client: Client, options: { displayName: string; avatarId: string }) {
    const player = this.state.addPlayer(client.sessionId, {
      displayName: options.displayName ?? 'Anonymous',
      avatarId: options.avatarId ?? 'default',
    })

    this.broadcast('player_joined', { playerId: player.id, displayName: player.displayName })
  }

  override onLeave(client: Client, consented: boolean) {
    if (consented) {
      this.state.removePlayer(client.sessionId)
    } else {
      // Allow reconnect window
      void (async () => {
        try {
          await (this.allowReconnection(client, 30) as unknown as Promise<void>)
          this.state.setPlayerConnected(client.sessionId, true)
        } catch {
          this.state.removePlayer(client.sessionId)
        }
      })()
    }
  }

  override onDispose() {
    console.log(`Room ${this.roomId} disposed`)
  }

  private handlePlayCard(client: Client, _action: RussianRouletteAction) {
    if (!this.state.isPlayerTurn(client.sessionId)) return
    // Game logic to be implemented
  }

  private handleCallBluff(client: Client) {
    if (!this.state.canCallBluff(client.sessionId)) return
    // Bluff resolution logic to be implemented
  }

  private handleSpinCylinder(client: Client) {
    if (!this.state.isPlayerTurn(client.sessionId)) return
    this.state.spinCylinder(client.sessionId)
    this.broadcast('cylinder_spun', { playerId: client.sessionId })
  }
}
