function TareaItem({titulo, prioridad, completada, onEliminar, onAlternar, id}) {
    return (
        <div className={`tarea-item ${completada ? "completada" : ""}`}>

            <button
                className="btn-check"
                onClick={() => onAlternar(id)}
                aria-label="Cambiar estado de la tarea"
            >
                {completada ? "✓" : ""}
            </button>

            <div className="tarea-info">
                <h3>{titulo}</h3>
                <p className="tarea-prioridad">
                    Prioridad: {prioridad}
                </p>
            </div>

            <div className="tarea-acciones">
                <span className={completada ? "estado-completada" : "estado-pendiente"}>
                    {completada ? "✓ Completada" : "⏳ Pendiente"}
                </span>

                <button
                    className="btn-eliminar"
                    onClick={() => onEliminar(id)}
                    aria-label="Eliminar tarea"
                >
                    <span className="icono-basura">
                        🗑
                    </span>
                </button>
            </div>

        </div>
    )
}

export default TareaItem