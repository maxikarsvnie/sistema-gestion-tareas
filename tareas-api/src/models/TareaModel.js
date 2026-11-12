import pool from '../config/db.js'

export async function obtenerTareas() {
    const [filas] = await pool.query(
        'SELECT * FROM tareas ORDER BY id DESC'
    )
    return filas.map(tarea => ({
        ...tarea,
        completada: Boolean(tarea.completada)
    }))
}

export async function obtenerTareaPorId(id) {
    const [filas] = await pool.query(
        'SELECT * FROM tareas WHERE id = ?',
        [id]
    )
    const tarea = filas[0]

    if (!tarea) {
        return null
    }
    return {
        ...tarea,
        completada: Boolean(tarea.completada)
    }
}

export async function crear(datos) {
    const {titulo, descripcion, prioridad} = datos

    const [resultado] = await pool.query(
        'INSERT INTO tareas (titulo, descripcion, prioridad) VALUES (?, ?, ?)',
        [titulo, descripcion || null, prioridad]
    )
    return obtenerTareaPorId(resultado.insertId)
}

export async function actualizar(id, datos) {
    const {titulo, descripcion, prioridad} = datos

    const [resultado] = await pool.query(
        'UPDATE tareas SET titulo = ?, descripcion = ?, prioridad = ? WHERE id = ?',
        [titulo, descripcion || null, prioridad, id]
    )

    if (resultado.affectedRows === 0) {
        return null
    }

    return obtenerTareaPorId(id)
}

export async function alternarCompletada(id) {
    const [resultado] = await pool.query(
        `UPDATE tareas
         SET completada = NOT completada
         WHERE id = ?`,
        [id]
    )

    if (resultado.affectedRows === 0) {
        return null
    }

    return obtenerTareaPorId(id)
}

export async function eliminar(id) {
    const [resultado] = await pool.query(
        'DELETE FROM tareas WHERE id = ?',
        [id]
    )

    return resultado.affectedRows > 0
}

export async function obtenerResumen() {
    const [filas] = await pool.query(`
        SELECT
            COUNT(*) AS total,
            SUM(completada = TRUE) AS completadas,
            SUM(completada = FALSE) AS pendientes
        FROM tareas
    `)

    return {
        total: Number(filas[0].total),
        completadas: Number(filas[0].completadas),
        pendientes: Number(filas[0].pendientes)
    }
}