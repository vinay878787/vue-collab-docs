import express from 'express'
import cors from 'cors'
import { WebSocketServer } from 'ws'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/health', (_, res) => {
  res.send('OK')
})

const server = app.listen(4000, () => {
  console.log('HTTP server running on 4000')
})

const wss = new WebSocketServer({ server })

wss.on('connection', (ws) => {
  console.log('WS connected')

  ws.on('message', (msg) => {
    console.log('received:', msg.toString())
  })
})
