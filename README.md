# 🎮 GamEZ - Colección de videojuegos (React)

Web hecha con **React + Vite** para el trabajo por parejas de Desarrollo Web en Entorno Cliente.

## Pareja

- Raúl Canto Peno
- Antonio Jesús Cejudo Valero

## Tema

Una colección de videojuegos de todas las plataformas (PC, PlayStation, Xbox, Nintendo y móvil).

## Qué hace

- Añadir videojuegos indicando nombre, plataforma y género (el nombre es obligatorio).
- Buscar videojuegos por nombre.
- Filtrar por plataforma.
- Marcar y desmarcar juegos como favoritos.
- Mostrar el número total de favoritos en la cabecera.
- Guardar la colección en `localStorage` para que no se pierda al recargar.

## Componentes

| Componente | Qué hace |
| --- | --- |
| `Header.jsx` | Cabecera con el título y el contador de favoritos |
| `GameForm.jsx` | Formulario para añadir videojuegos |
| `SearchBar.jsx` | Buscador por nombre y filtro por plataforma |
| `GameList.jsx` | Recorre el array de juegos y pinta las tarjetas |
| `GameCard.jsx` | Tarjeta de cada juego con el botón de favorito |

## Cómo arrancarla

```bash
npm install
npm run dev
```

Y abrir la dirección que sale en la terminal (normalmente http://localhost:5173).

## Captura de pantalla

_(Añadir aquí la captura: guardarla como `captura.png` en la raíz y poner `![Captura](captura.png)`)_
