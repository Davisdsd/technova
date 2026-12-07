/* =========================================================
   PÁGINA DE INICIO - TechNova
   Se encarga de mostrar las categorías, los productos en
   oferta y los productos destacados.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const grillaCategorias = document.getElementById("grillaCategorias");
  const grillaOfertas = document.getElementById("grillaOfertas");
  const grillaDestacados = document.getElementById("grillaDestacados");

  // 1. Tarjetas de categorías.
  if (grillaCategorias) {
    grillaCategorias.innerHTML = CATEGORIAS.map(
      (categoria) => `
        <a class="categoria" href="catalogo.html?categoria=${categoria.id}">
          <span class="categoria__icono"><i class="fa-solid ${categoria.icono}"></i></span>
          <h3>${categoria.nombre}</h3>
          <p>${categoria.descripcion}</p>
          <span class="categoria__enlace">Ver productos <i class="fa-solid fa-arrow-right"></i></span>
        </a>
      `
    ).join("");
  }

  // 2. Productos con etiqueta "Oferta".
  if (grillaOfertas) {
    const ofertas = PRODUCTOS.filter((producto) => producto.etiqueta === "Oferta");
    grillaOfertas.innerHTML = ofertas.map(TechNova.crearTarjetaProducto).join("");
  }

  // 3. Productos destacados.
  if (grillaDestacados) {
    const destacados = PRODUCTOS.filter((producto) => producto.destacado).slice(0, 8);
    grillaDestacados.innerHTML = destacados.map(TechNova.crearTarjetaProducto).join("");
  }

  // Las tarjetas se crean después de iniciar el header, por lo que
  // se vuelven a pintar los corazones de favoritos.
  TechNova.actualizarBotonesFavoritos();
});
