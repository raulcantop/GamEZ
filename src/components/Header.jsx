// Componente Header: la cabecera de la web
// Recibe por props el número de favoritos para enseñarlo arriba
function Header({ totalFavoritos }) {
  return (
    <header className="header">
      <h1>🎮 Mi colección de videojuegos</h1>
      {/* Mostramos el contador de favoritos que nos pasa App */}
      <p className="contador">⭐ Favoritos: {totalFavoritos}</p>
    </header>
  )
}

export default Header
