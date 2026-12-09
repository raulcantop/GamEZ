// Componente GameCard: la tarjeta de un solo juego
// Recibe el juego por props (padre -> hijo)
// y una función para avisar al padre cuando se pulsa favorito (hijo -> padre)
function GameCard({ juego, onFavorito }) {
  return (
    <div className="tarjeta">
      <h3>{juego.nombre}</h3>
      <p>Plataforma: {juego.plataforma}</p>
      <p>Género: {juego.genero}</p>
      {/* Al hacer click avisamos al padre pasándole el id del juego */}
      <button className="btn-fav" onClick={() => onFavorito(juego.id)}>
        {/* Si es favorito sale la estrella llena, si no la vacía */}
        {juego.favorito ? '★ Quitar favorito' : '☆ Marcar favorito'}
      </button>
    </div>
  )
}

export default GameCard
