const connections = new Map<string, WebSocket>()

function registerConnection(userId: string, socket: WebSocket) {
  connections.set(userId, socket)
}

function sendToUser(userId: string, message: string) {
  const socket = connections.get(userId)
  socket?.send(JSON.stringify({ message }))
}

export { registerConnection, sendToUser }