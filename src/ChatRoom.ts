import { Server, type Connection } from 'partyserver'
import type { Env } from './Env'

export class ChatRoom extends Server<Env> {
	public static options = {
		hibernate: true,
	};

  messages: { username: string; message: string; timestamp: number }[] = []

  onConnect(conn: Connection) {
    conn.send(JSON.stringify({
      type: 'history',
      messages: this.messages
    }))

    this.broadcast(JSON.stringify({
      type: 'system',
      message: `User joined (${[...this.getConnections()].length} online)`
    }))
  }

  onClose(_conn: Connection) {
    this.broadcast(JSON.stringify({
      type: 'system',
      message: `User left (${[...this.getConnections()].length} online)`
    }))
  }

  onMessage(_conn: Connection, message: string) {
    try {
      const data = JSON.parse(message)

      if (data.type === 'chat') {
        const chatMessage = {
          username: data.username || 'Anonymous',
          message: data.message,
          timestamp: Date.now()
        }

        this.messages.push(chatMessage)
        if (this.messages.length > 100) {
          this.messages.shift()
        }

        this.broadcast(JSON.stringify({
          type: 'chat',
          ...chatMessage
        }))
      }
    } catch (e) {
      console.error('Invalid message:', e)
    }
  }
}
