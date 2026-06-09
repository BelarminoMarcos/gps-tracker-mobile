import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: { origin: '*' },
})

app.use(cors())
app.get('/', (_req, res) => res.send('GPS Tracker Server Running'))

const latestLocations = new Map<string, { lat: number; lng: number; label: string }>()

io.on('connection', (socket) => {
  console.log(`Cliente conectado: ${socket.id}`)

  socket.on('join-track', (trackingId: string) => {
    socket.join(trackingId)
    console.log(`${socket.id} se unió a: ${trackingId}`)

    const last = latestLocations.get(trackingId)
    if (last) {
      socket.emit('location-update', {
        id: 'server',
        lat: last.lat,
        lng: last.lng,
        label: last.label,
      })
    }
  })

  socket.on('update-location', (data: { trackingId: string; lat: number; lng: number; label?: string }) => {
    latestLocations.set(data.trackingId, {
      lat: data.lat,
      lng: data.lng,
      label: data.label || 'Usuario',
    })
    socket.to(data.trackingId).emit('location-update', {
      id: socket.id,
      lat: data.lat,
      lng: data.lng,
      label: data.label || 'Usuario',
    })
  })

  socket.on('disconnect', () => {
    console.log(`Cliente desconectado: ${socket.id}`)
  })
})

httpServer.listen(3001, () => {
  console.log('Servidor GPS corriendo en http://0.0.0.0:3001')
})
