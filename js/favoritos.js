/* =========================================================
   FAVORITOS - TechNova
   Muestra los productos guardados como favoritos y permite
   eliminarlos o agregarlos al carrito.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const grilla = document.getElementById("grillaFavoritos");
  const vacio = document.getElementById("favoritosVacio");
  const contador = document.getElementById("contadorFavoritosTexto");
  const botonTodos = document.getElementById("agregarTodosFavoritos");

  function renderizar() {
    const favoritos = TechNova.obtenerFavoritos()
      .map((id) => TechNova.productoPorId(id))
      .filter(Boolean);

    if (grilla) grilla.innerHTML = favoritos.map(TechNova.crearTarjetaProducto).join("");
    if (vacio) vacio.classList.toggle("oculto", favoritos.length > 0);
    if (contador) {
      contador.textContent =
        favoritos.length === 0
          ? "Todavía no tienes productos favoritos"
          : `Tienes ${favoritos.length} producto${favoritos.length === 1 ? "" : "s"} guardado${favoritos.length === 1 ? "" : "s"}`;
    }
    if (botonTodos) botonTodos.classList.toggle("oculto", favoritos.length === 0);

    TechNova.actualizarBotonesFavoritos();
  }

  // Al quitar un favorito se vuelve a dibujar la grilla.
  document.addEventListener("technova:favoritos", renderizar);

  // Agrega todos los favoritos al carrito de una sola vez.
  if (botonTodos) {
    botonTodos.addEventListener("click", () => {
      TechNova.obtenerFavoritos().forEach((id) => TechNova.agregarAlCarrito(id, 1));
      TechNova.aviso("Favoritos agregados", "Los productos se sumaron al carrito", "success");
    });
  }

  renderizar();
});
