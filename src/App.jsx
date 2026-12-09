import { useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import GameForm from './components/GameForm'
import GameList from './components/GameList'

// Juegos de ejemplo para que la lista no salga vacía la primera vez
const juegosIniciales = [
  { id: 1, nombre: 'The Legend of Zelda', plataforma: 'Nintendo', genero: 'Aventura', favorito: false },
  { id: 2, nombre: 'God of War', plataforma: 'PlayStation', genero: 'Acción', favorito: true },
  { id: 3, nombre: 'Halo', plataforma: 'Xbox', genero: 'Shooter', favorito: false },
  { id: 4, nombre: 'Minecraft', plataforma: 'PC', genero: 'Sandbox', favorito: false },
]

// Lee los juegos guardados en localStorage
// Si no hay nada o falla, devuelve los juegos de ejemplo
function cargarJuegos() {
  try {
    const guardados = localStorage.getItem('juegos')
    return guardados ? JSON.parse(guardados) : juegosIniciales
  } catch {
    return juegosIniciales
  }
}

function App() {
  // Estado con la lista de juegos (empieza con lo que haya en localStorage)
  const [juegos, setJuegos] = useState(cargarJuegos)
  // Estados del buscador
  const [busqueda, setBusqueda] = useState('')
  const [plataforma, setPlataforma] = useState('Todas')
  // Mensaje por si falla el guardado
  const [errorGuardar, setErrorGuardar] = useState('')

  // Cambia la lista de juegos y la guarda en localStorage
  function guardarJuegos(nuevaLista) {
    setJuegos(nuevaLista)
    try {
      localStorage.setItem('juegos', JSON.stringify(nuevaLista))
      setErrorGuardar('')
    } catch {
      // Si el navegador no deja guardar, avisamos al usuario
      setErrorGuardar('No se ha podido guardar la colección en el navegador')
    }
  }

  // Cambia el favorito de un juego (la llama GameCard a través de GameList)
  function cambiarFavorito(id) {
    const nuevaLista = juegos.map((juego) =>
      juego.id === id ? { ...juego, favorito: !juego.favorito } : juego
    )
    guardarJuegos(nuevaLista)
  }

  // Añade un juego nuevo que viene del formulario
  function agregarJuego(nuevoJuego) {
    // Usamos Date.now() como id para que sea único
    const juego = { ...nuevoJuego, id: Date.now(), favorito: false }
    guardarJuegos([...juegos, juego])
  }

  // Filtramos los juegos según el buscador y la plataforma elegida
  const juegosFiltrados = juegos.filter((juego) => {
    const coincideNombre = juego.nombre.toLowerCase().includes(busqueda.toLowerCase())
    const coincidePlataforma = plataforma === 'Todas' || juego.plataforma === plataforma
    return coincideNombre && coincidePlataforma
  })

  // Contamos cuántos juegos son favoritos
  const totalFavoritos = juegos.filter((juego) => juego.favorito).length

  return (
    <div className="app">
      <Header totalFavoritos={totalFavoritos} />

      {/* Si falla localStorage enseñamos un aviso */}
      {errorGuardar && <p className="error">{errorGuardar}</p>}

      <main>
        <GameForm onAgregar={agregarJuego} />

        <section>
          <SearchBar
            busqueda={busqueda}
            onBusqueda={setBusqueda}
            plataforma={plataforma}
            onPlataforma={setPlataforma}
          />

          {/* Contenido condicional: si no hay resultados mostramos un mensaje */}
          {juegosFiltrados.length === 0 ? (
            <p className="vacio">No hay juegos que coincidan con la búsqueda 😕</p>
          ) : (
            <GameList juegos={juegosFiltrados} onFavorito={cambiarFavorito} />
          )}
        </section>
      </main>
    </div>
  )
}

export default App
