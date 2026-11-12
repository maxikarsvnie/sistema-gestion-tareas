import TareaItem from './components/TareaItem'
import Tarjeta from './components/Tarjeta'
import {useState, useEffect} from 'react'
import "./App.css"

const API_URL = import.meta.env.VITE_API_URL

function App() {
  
  //Estado para el filtro de tareas
  const [filtro, setFiltro] = useState("Todas")
  
  //Array de targetas
  const [tareas, setTareas] = useState([])

  // Estado para controlar la carga de datos
  const [cargando, setCargando] = useState(true)

  // Estado para guardar posibles errores
  const [error, setError] = useState(null)

  useEffect(() => {

    async function cargarTareas() {
      try {
        const respuesta = await fetch(`${API_URL}/tareas`)

        if (!respuesta.ok) {
          throw new Error(`No se pudo obtener las tareas`)
        }
        
        const datos = await respuesta.json()

        setTareas(datos)
        setError(null)
        
      } catch (error) {
        setError(error.message)
      } finally {
        setCargando(false)
      }

    }

    cargarTareas()

  }, [])

  //filtra las tareas completadas
  const completadas = tareas.filter(tarea => tarea.completada === true)

  //Fitra las tareas pendientes
  const pendientes = tareas.filter(tarea => tarea.completada === false)
  
  //Objeto para ordenar las tareas por prioridad
  const prioridad = {
    alta: 1,
    media: 2,
    baja: 3
  }
  
  //Ordena las tareas por prioridad 
  const ordenadas = [...tareas].sort((a, b) => {
    return prioridad[a.prioridad.toLowerCase()] - prioridad[b.prioridad.toLowerCase()]
  })

  //Filtra las tareas según el filtro seleccionado
  const tareasFiltradas = ordenadas.filter(tarea => {
    if(filtro === "Completadas") {
      return tarea.completada
    }
    if(filtro === "Pendientes") {
      return !tarea.completada
    }
    return true
  })

  //Estado para el formulario de agregar tareas
  const [formulario, setFormulario] = useState({
    titulo: "",
    prioridad: "Media"
  })

  //Maneja los cambios en el formulario
  function manejarCambio(e) {
    const {name, value} = e.target
    setFormulario({
      ...formulario,
      [name]: value
    })
  }

  //Agrega una nueva tarea al array de tareas
  async function agregarTarea() {
    if(!formulario.titulo.trim()) {
      return
    }

    //Crea un nuevo objeto de tarea con los datos del formulario
    const nuevaTarea = {
      titulo: formulario.titulo,
      prioridad: formulario.prioridad.toLowerCase(),
      completada: false
    }

    try {
      const respuesta = await fetch(`${API_URL}/tareas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevaTarea)
      })

      const datos = await respuesta.json()
      
      if (!respuesta.ok) {
        throw new Error(datos.error || "No se pudo agregar la tarea")
      }

      setTareas(tareasAnteriores => [...tareasAnteriores, datos])
      setError(null)

      setFormulario({
        titulo: "",
        prioridad: "Media"
      })

    } catch (error) {
      setError(error.message)
    }
  }

  //Elimina una tarea del array de tareas
  async function eliminarTarea(id) {
    if(!window.confirm("¿Estás seguro de eliminar esta tarea?")) {
      return
    }
    const respuesta = await fetch(`${API_URL}/tareas/${id}`, {
      method: "DELETE"
    })


    if (!respuesta.ok) {
      const datos = await respuesta.json()
      throw new Error(datos.error || "No se pudo eliminar la tarea")
    }

    setTareas(tareasAnteriores => 
      tareasAnteriores.filter(tarea => tarea.id !== id)
    )
  }

  //Alterna el estado de completada de una tarea
  async function alternarTarea(id) {
    const respuesta = await fetch(`${API_URL}/tareas/${id}/completada`, {
      method: "PATCH"
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
      throw new Error(datos.error || "No se pudo actualizar la tarea")
    }

    setTareas(tareasAnteriores =>
      tareasAnteriores.map(tarea =>
        tarea.id === id ? datos : tarea
      )
    )

  }

  //Borra todas las tareas completadas del array de tareas
  async function borrarTareasCompletadas() {
    if (completadas.length === 0) {
      return
    }

    if (!window.confirm("¿Eliminar todas las tareas completadas?")) {
      return
    }

    for (const tarea of completadas) {
      const respuesta = await fetch(`${API_URL}/tareas/${tarea.id}`, {
        method: "DELETE"
      })

      if (!respuesta.ok) {
        const datos = await respuesta.json()
        throw new Error(datos.error || "No se pudieron eliminar las tareas")
      }

      setTareas(tareasAnteriores =>
        tareasAnteriores.filter(actual => actual.id !== tarea.id)
      )
    }
  }

  // Ejecuta una acción y captura posibles errores
  async function ejecutarAccion(accion, id) {
    try {
      setError(null)
      await accion(id)
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <main className="App">
      <header className="App-header">
        <div>
          <span className="subtitulo">ORGANIZACIÓN PERSONAL</span>
          <h1>Mis tareas</h1>
        </div>
      </header>
      
      <Tarjeta>
        <section className="resumen">
          <div>
            <span className='icono-resumen'>▤</span>
            <div className='datos-resumen'>
              <span>Total de tareas</span>
              <h2>{tareas.length}</h2>
            </div>
          </div>
          <div>
            <span className="icono-resumen">✓</span>
            <div className='datos-resummen'>
              <span>Completadas</span>
              <h2>{completadas.length}</h2>
            </div>
          </div>
          <div>
            <span className="icono-resumen">◷</span>
            <div className='datos-resumen'>
              <span>Pendientes</span>
              <h2>{pendientes.length}</h2>
            </div>
          </div>
        </section>
      </Tarjeta>
          
      <Tarjeta>
        <h2>Mis proyectos</h2>

        {cargando && <p>Cargando tareas...</p>}

        {error && <p>Error: {error}</p>}
        
        <div className='filtros'>
          <button className = {filtro === "Todas" ? "activo" : ""} onClick={() => setFiltro("Todas")}>
            Todas
          </button>
          <button className = {filtro === "Completadas" ? "activo" : ""} onClick={() => setFiltro("Completadas")}>
            Completadas
          </button>
          <button className = {filtro === "Pendientes" ? "activo" : ""} onClick={() => setFiltro("Pendientes")}>
            Pendientes
          </button>
        </div>

        <div className='lista-tareas'>
          {tareasFiltradas.map(tarea => (
            <TareaItem 
              key={tarea.id}
              id={tarea.id}
              titulo={tarea.titulo}
              prioridad={tarea.prioridad}
              completada={tarea.completada}
              onEliminar={(id) => ejecutarAccion(eliminarTarea, id)}
              onAlternar={(id) => ejecutarAccion(alternarTarea, id)}
            />
          ))}
        </div>

        {/* Formulario para agregar una nueva tarea */}
        <form className='formulario' onSubmit ={(e) => {
          e.preventDefault()
          agregarTarea()
        }}>

          <h3>Nueva tarea</h3>

          <input
            type="text"
            name="titulo"
            placeholder="Nombre de la tarea"
            value={formulario.titulo}
            onChange={manejarCambio}
          />
        
          <select
            name="prioridad"
            value={formulario.prioridad}
            onChange={manejarCambio}
          >
            <option value="Alta">Alta</option>
            <option value="Media">Media</option>
            <option value="Baja">Baja</option>
          </select>

          <button type="submit">
            <span className='icono-agregar'>+</span>
            Agregar tareas
            </button>
        </form>

        <button className='btn-eliminar-todas' onClick={() => ejecutarAccion(borrarTareasCompletadas, null)}>
          Borrar tareas completadas
        </button>
      </Tarjeta>
    </main>
  )
}

export default App
