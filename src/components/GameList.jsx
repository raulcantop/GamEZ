import GameCard from './GameCard'

// Componente GameList: pinta la lista de juegos
// Recibe el array de juegos y la función de favoritos desde App
function GameList({ juegos, onFavorito }) {
  return (
    <div className="lista">
      {/* Recorremos el array con map y usamos el id como key única */}
      {juegos.map((juego) => (
        <GameCard key={juego.id} juego={juego} onFavorito={onFavorito} />
      ))}
    </div>
  )
}

export default GameList
