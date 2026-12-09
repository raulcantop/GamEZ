// Componente SearchBar: buscador por nombre y filtro por plataforma
// Los valores los guarda App, aquí solo los mostramos y avisamos cuando cambian
function SearchBar({ busqueda, onBusqueda, plataforma, onPlataforma }) {
  return (
    <div className="buscador">
      <input
        type="text"
        placeholder="🔍 Buscar por nombre..."
        value={busqueda}
        onChange={(e) => onBusqueda(e.target.value)}
      />

      <select value={plataforma} onChange={(e) => onPlataforma(e.target.value)}>
        <option value="Todas">Todas las plataformas</option>
        <option>PC</option>
        <option>PlayStation</option>
        <option>Xbox</option>
        <option>Nintendo</option>
        <option>Móvil</option>
      </select>
    </div>
  )
}

export default SearchBar
