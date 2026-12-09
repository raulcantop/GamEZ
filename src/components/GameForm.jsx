import { useState } from 'react'

// Componente GameForm: formulario para añadir un juego nuevo
// Cuando el formulario es correcto avisa al padre con onAgregar (hijo -> padre)
function GameForm({ onAgregar }) {
  // Cada campo del formulario tiene su propio estado (campos controlados)
  const [nombre, setNombre] = useState('')
  const [plataforma, setPlataforma] = useState('PC')
  const [genero, setGenero] = useState('')
  const [error, setError] = useState('')

  function enviarFormulario(e) {
    // Evitamos que la página se recargue al enviar
    e.preventDefault()

    // Validación: el nombre no puede estar vacío
    if (nombre.trim() === '') {
      setError('El nombre del juego es obligatorio')
      return
    }

    // Si todo está bien se lo mandamos al padre
    onAgregar({ nombre: nombre.trim(), plataforma, genero: genero.trim() || 'Sin género' })

    // Limpiamos el formulario
    setNombre('')
    setGenero('')
    setError('')
  }

  return (
    <form className="formulario" onSubmit={enviarFormulario}>
      <h2>Añadir videojuego</h2>

      <input
        type="text"
        placeholder="Nombre del juego"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <select value={plataforma} onChange={(e) => setPlataforma(e.target.value)}>
        <option>PC</option>
        <option>PlayStation</option>
        <option>Xbox</option>
        <option>Nintendo</option>
        <option>Móvil</option>
      </select>

      <input
        type="text"
        placeholder="Género (acción, rol...)"
        value={genero}
        onChange={(e) => setGenero(e.target.value)}
      />

      {/* El mensaje de error solo sale si hay error */}
      {error && <p className="error">{error}</p>}

      <button type="submit">Añadir</button>
    </form>
  )
}

export default GameForm
