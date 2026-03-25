import express from 'express'
import { Server } from 'colyseus'
import { createServer } from 'http'
import { monitor } from '@colyseus/monitor'
import { RussianRouletteRoom } from './rooms/RussianRoulette'

const PORT = Number(process.env.PORT ?? 2567)

async function main() {
  const app = express()
  const httpServer = createServer(app)

  app.use(express.json())

  const gameServer = new Server({ server: httpServer })

  // Register game rooms
  gameServer.define('russian-roulette', RussianRouletteRoom)

  // Colyseus monitor (dev only)
  if (process.env.NODE_ENV !== 'production') {
    app.use('/colyseus', monitor())
  }

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() })
  })

  await gameServer.listen(PORT)
  console.log(`Game server running on port ${PORT}`)
}

main().catch(console.error)
