import { useState } from 'react'
import Header from './components/Header'
import GameList from './components/GameList'
import GameForm from './components/GameForm'

// Juegos de ejemplo para que la lista no salga vacía al principio
const juegosIniciales = [
  { id: 1, nombre: 'The Legend of Zelda', plataforma: 'Nintendo', genero: 'Aventura', favorito: false },
  { id: 2, nombre: 'God of War', plataforma: 'PlayStation', genero: 'Acción', favorito: true },
  { id: 3, nombre: 'Halo', plataforma: 'Xbox', genero: 'Shooter', favorito: false },
  { id: 4, nombre: 'Minecraft', plataforma: 'PC', genero: 'Sandbox', favorito: false },
]

function App() {
  // Estado con la lista de juegos
  const [juegos, setJuegos] = useState(juegosIniciales)

  // Cambia el favorito de un juego (la llama GameCard a través de GameList)
  function cambiarFavorito(id) {
    const nuevaLista = juegos.map((juego) =>
      juego.id === id ? { ...juego, favorito: !juego.favorito } : juego
    )
    setJuegos(nuevaLista)
  }

  // Añade un juego nuevo que viene del formulario
  function añadirJuego(nuevoJuego) {
    // Usamos Date.now() como id para que sea único
    const juego = { ...nuevoJuego, id: Date.now(), favorito: false }
    setJuegos([...juegos, juego])
  }

  // Contamos cuántos juegos son favoritos
  const totalFavoritos = juegos.filter((juego) => juego.favorito).length

  return (
    <div className="app">
      <Header totalFavoritos={totalFavoritos} />
      <main>
        <GameForm onAñadir={añadirJuego} />
        <GameList juegos={juegos} onFavorito={cambiarFavorito} />
      </main>
    </div>
  )
}

export default App
