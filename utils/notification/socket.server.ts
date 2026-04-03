// socket.server.ts
import fastifyWebsocket from '@fastify/websocket'
import { registerConnection } from './notificationSocket.js'
import type { FastifyTypedInstance } from '@/type.js'
import z from 'zod'

export async function setupWebsocket(app: FastifyTypedInstance) {
  app.register(fastifyWebsocket)

  app.get('/ws', {
    schema: {
      querystring: z.object({
        userId: z.string()
      })
    }, websocket: true 
  }, (connection: any, request: any) => {
    const userId: string = request.query.userId

    registerConnection(userId, connection.socket)
  })
}