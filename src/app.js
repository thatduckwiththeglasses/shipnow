import express from 'express'
import http from 'http'

const app = express()

const server = http.createServer(app);

app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenido a ShipNow API'
  })
})

const PORT = 8080

app.listen(PORT, () => {
  console.log(`Servidor ShipNow ejecutándose en el puerto ${PORT}`)
})

export default server;