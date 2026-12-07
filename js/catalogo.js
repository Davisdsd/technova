/* =========================================================
   CATÁLOGO - TechNova
   Aplica búsqueda por texto, filtro por categoría, rango de
   precio y ordenamiento. Los filtros también se pueden recibir
   por la URL, por ejemplo: catalogo.html?categoria=audio
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const busqueda = document.getElementById("busqueda");
  const filtroCategoria = document.getElementById("filtroCategoria");
  const precioMin = document.getElementById("precioMin");
  const precioMax = document.getElementById("precioMax");
  const orden = document.getElementById("orden");
  const grilla = document.getElementById("grillaCatalogo");
  const contador = document.getElementById("contadorResultados");
  const sinResultados = document.getElementById("sinResultados");
  const botonLimpiar = document.getElementById("botonLimpiar");

  // Llena el selector de categorías con los datos del catálogo.
  if (filtroCategoria) {
    filtroCategoria.innerHTML =
      '<option value="">Todas las categorías</option>' +
      CATEGORIAS.map((categoria) => `<option value="${categoria.id}">${categoria.nombre}</option>`).join("");
  }

  // Lee los parámetros de la URL para aplicar filtros iniciales.
  const parametros = new URLSearchParams(location.search);
  const categoriaInicial = parametros.get("categoria");
  const textoInicial = parametros.get("buscar");
  if (categoriaInicial && filtroCategoria) filtroCategoria.value = categoriaInicial;
  if (textoInicial && busqueda) busqueda.value = textoInicial;

  // Devuelve la lista de productos después de aplicar todos los filtros.
  function filtrarProductos() {
    const texto = (busqueda?.value || "").trim().toLowerCase();
    const categoria = filtroCategoria?.value || "";
    const minimo = precioMin?.value !== "" ? Number(precioMin.value) : 0;
    const maximo = precioMax?.value !== "" ? Number(precioMax.value) : Infinity;

    let resultado = PRODUCTOS.filter((producto) => {
      const coincideTexto =
        !texto ||
        producto.nombre.toLowerCase().includes(texto) ||
        producto.descripcion.toLowerCase().includes(texto) ||
        TechNova.categoriaNombre(producto.categoria).toLowerCase().includes(texto);
      const coincideCategoria = !categoria || producto.categoria === categoria;
      const coincidePrecio = producto.precio >= minimo && producto.precio <= maximo;
      return coincideTexto && coincideCategoria && coincidePrecio;
    });

    // Ordenamiento seleccionado por el usuario.
    switch (orden?.value) {
      case "precio-asc":
        resultado.sort((a, b) => a.precio - b.precio);
        break;
      case "precio-desc":
        resultado.sort((a, b) => b.precio - a.precio);
        break;
      case "nombre":
        resultado.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
        break;
      case "valoracion":
        resultado.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // "relevancia": los destacados aparecen primero.
        resultado.sort((a, b) => Number(b.destacado) - Number(a.destacado));
    }

    return resultado;
  }

  // Actualiza la URL sin recargar la página para poder compartir filtros.
  function actualizarURL() {
    const url = new URL(location.href);
    const categoria = filtroCategoria?.value || "";
    const texto = (busqueda?.value || "").trim();

    if (categoria) url.searchParams.set("categoria", categoria);
    else url.searchParams.delete("categoria");

    if (texto) url.searchParams.set("buscar", texto);
    else url.searchParams.delete("buscar");

    history.replaceState(null, "", url);
  }

  // Dibuja el catálogo y actualiza el contador y el estado vacío.
  function renderizar() {
    const productos = filtrarProductos();

    if (grilla) {
      grilla.innerHTML = productos.map(TechNova.crearTarjetaProducto).join("");
    }
    if (contador) {
      contador.textContent = `Mostrando ${productos.length} de ${PRODUCTOS.length} productos`;
    }
    if (sinResultados) {
      sinResultados.classList.toggle("oculto", productos.length > 0);
    }

    TechNova.actualizarBotonesFavoritos();
    actualizarURL();
  }

  // Escucha los cambios de cada control del filtro.
  [filtroCategoria, precioMin, precioMax, orden].forEach((control) => {
    if (control) control.addEventListener("input", renderizar);
  });

  // La búsqueda se retrasa un poco para no redibujar en cada tecla.
  let temporizador;
  if (busqueda) {
    busqueda.addEventListener("input", () => {
      clearTimeout(temporizador);
      temporizador = setTimeout(renderizar, 250);
    });
  }

  // Botón para restablecer todos los filtros.
  if (botonLimpiar) {
    botonLimpiar.addEventListener("click", () => {
      if (busqueda) busqueda.value = "";
      if (filtroCategoria) filtroCategoria.value = "";
      if (precioMin) precioMin.value = "";
      if (precioMax) precioMax.value = "";
      if (orden) orden.value = "relevancia";
      renderizar();
      TechNova.aviso("Filtros restablecidos", "Se muestran todos los productos", "info");
    });
  }

  // Primera pintura del catálogo.
  renderizar();
});
