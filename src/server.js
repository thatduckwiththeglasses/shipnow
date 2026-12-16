import { config } from './config/index.js'
import server from './app.js'

server.listen(config.port, () => {
  console.log(`Servidor corriendo en puerto ${config.port}`)
})
