const connections = new Map<string, WebSocket>()

function registerConnection(userId: string, socket: WebSocket) {
  connections.set(userId, socket)
}

function sendToUser(userId: string, message: string, postId: string) {
  const socket = connections.get(userId)
  socket?.send(JSON.stringify({ message, postId }))
}

export { registerConnection, sendToUser }