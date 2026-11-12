import { Router } from 'express'
import * as TareaController from '../controllers/TareaController.js'

const router = Router()

// Obtener todas las tareas
router.get('/', TareaController.listar)

router.get('/resumen', TareaController.resumen)

// Obtener una tarea por ID
router.get('/:id', TareaController.obtenerPorId)

// Crear una tarea
router.post('/', TareaController.crear)

// Actualizar una tarea
router.put('/:id', TareaController.actualizar)

// Alternar estado de completada
router.patch('/:id/completada', TareaController.alternarCompletada)

// Eliminar una tarea
router.delete('/:id', TareaController.eliminar)

export default router
