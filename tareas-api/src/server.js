import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import TareaRoutes from './routes/TareaRoutes.js'

const app = express()

app.use(cors({
    origin: process.env.FRONTEND_URL
}))

app.use(express.json())

// Rutas de tareas
app.use('/api/tareas', TareaRoutes)

// Manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada'
    })
})

// Manejo de errores internos
app.use((error, req, res, next) => {
    console.error(error)

    res.status(500).json({
        error: 'Error interno del servidor'
    })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`)
})