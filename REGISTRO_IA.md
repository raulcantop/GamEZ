# Registro de uso de IA - GamEZ (React)

## 1. Herramienta utilizada
- **Claude:** usada como apoyo para entender cómo funciona React y para ir resolviendo dudas sobre cada parte del proyecto, además de añadir comentarios claros con los que estudiar el código.

---

## 2. Para qué la hemos usado
En general, fuimos consultando a Claude para entender y construir **cada función y apartado que necesitábamos crear** en la web:
- **Estructura y componentes:** aprender a dividir la aplicación en componentes propios (`Header`, `GameForm`, `SearchBar`, `GameList`, `GameCard`) y comunicarlos de padre a hijo y de hijo a padre mediante `props`.
- **Estado con `useState`:** guardar la lista de juegos, el texto del buscador y la plataforma elegida, y ver cómo la pantalla se actualiza sola al cambiarlos.
- **Formulario con validación:** crear un formulario controlado para añadir juegos (nombre, plataforma y género) que no deja guardar si el nombre está vacío.
- **Buscador y filtros:** filtrar los juegos por nombre y por plataforma con `filter()` sin modificar el array original, y mostrar un mensaje cuando no hay resultados.
- **Favoritos:** marcar y desmarcar juegos como favoritos y mostrar el total en la cabecera.
- **Persistencia en `localStorage`:** guardar la colección para que no se pierda al recargar, con un aviso si el navegador no deja guardar.
- **Comentarios y guía de estudio:** pedir explicaciones sencillas dentro de cada archivo para comprender el código y prepararnos la defensa en clase.

---

## 3. Qué tuvimos que corregir o ajustar durante el desarrollo
- **Guardado con `useEffect`:** al principio guardábamos en `localStorage` dentro de un `useEffect` que también cambiaba el estado del mensaje de error, y el linter avisaba de que eso provoca renders de más. Lo cambiamos por una función `guardarJuegos()` que actualiza el estado y guarda en `localStorage` en el mismo momento.
- **Nombre de la prop con `ñ`:** la prop del formulario se llamaba `onAñadir`. Aunque funcionaba, la renombramos a `onAgregar` para evitar problemas con caracteres especiales.
- **Clave única en la lista:** al pintar los juegos con `.map()` usamos `key={juego.id}`, y para los juegos nuevos generamos el id con `Date.now()` para que no se repita.
- **Arranque en el ordenador del centro:** Vite 8 no arrancaba en los ordenadores del instituto porque el Control de aplicaciones de Windows bloquea uno de sus archivos. No tocamos nada del sistema y lo probamos en otro equipo.
