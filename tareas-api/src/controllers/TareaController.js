import * as TareaModel from '../models/TareaModel.js'

export async function listar(req, res, next) {
    try {
        const tareas = await TareaModel.obtenerTareas()

        res.json(tareas) 
    } catch (error) {
        next(error)
    }
}

export async function obtenerPorId(req, res, next) {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'El ID debe ser un número positivo'
            })
        }

        const tarea = await TareaModel.obtenerTareaPorId(id)

        if (!tarea) {
            return res.status(404).json({
                error: 'Tarea no encontrada'
            })
        }

        res.json(tarea)

    } catch (error) {
        next(error)
    }
}

export async function crear(req, res, next) {
    try {
        const { titulo, descripcion, prioridad } = req.body ?? {}

        if (!titulo || !titulo.trim()) {
            return res.status(400).json({
                error: 'El título es obligatorio'
            })
        }

        const prioridadesValidas = ['baja', 'media', 'alta']

        if (!prioridadesValidas.includes(prioridad)) {
            return res.status(400).json({
                error: 'La prioridad debe ser baja, media o alta'
            })
        }

        const nuevaTarea = await TareaModel.crear({
            titulo: titulo.trim(),
            descripcion,
            prioridad
        })

        res.status(201).json(nuevaTarea)

    } catch (error) {
        next(error)
    }
}

export async function actualizar(req, res, next) {
    try {
        const id = Number(req.params.id)
        const { titulo, descripcion, prioridad } = req.body ?? {}

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'ID inválido'
            })
        }

        if (typeof titulo !== 'string' || !titulo.trim()) {
            return res.status(400).json({
                error: 'El título es obligatorio'
            })
        }

        const prioridadesValidas = ['baja', 'media', 'alta']

        if (!prioridadesValidas.includes(prioridad)) {
            return res.status(400).json({
                error: 'Prioridad inválida'
            })
        }

        const tareaActualizada = await TareaModel.actualizar(id, {
            titulo: titulo.trim(),
            descripcion,
            prioridad
        })

        if (!tareaActualizada) {
            return res.status(404).json({
                error: 'Tarea no encontrada'
            })
        }

        res.json(tareaActualizada)

    } catch (error) {
        next(error)
    }
}

export async function alternarCompletada(req, res, next) {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'ID inválido'
            })
        }

        const tarea = await TareaModel.alternarCompletada(id)

        if (!tarea) {
            return res.status(404).json({
                error: 'Tarea no encontrada'
            })
        }

        res.json(tarea)

    } catch (error) {
        next(error)
    }
}

export async function eliminar(req, res, next) {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'ID inválido'
            })
        }

        const eliminada = await TareaModel.eliminar(id)

        if (!eliminada) {
            return res.status(404).json({
                error: 'Tarea no encontrada'
            })
        }

        res.status(204).send()

    } catch (error) {
        next(error)
    }
}

export async function resumen(req, res, next) {
    try {

        console.log('Entró al controlador resumen')

        const resultado = await TareaModel.obtenerResumen()

        console.log('Resultado de MySQL:', resultado)

        res.json(resultado)

    } catch (error) {
        console.error('ERROR EN RESUMEN:', error)
        next(error)
    }
}