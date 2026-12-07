/* =========================================================
   DETALLE DEL PRODUCTO - TechNova
   Lee el identificador enviado por la URL (producto.html?id=1),
   muestra la información del producto, permite cambiar la
   cantidad y agregarlo al carrito o a favoritos.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const parametros = new URLSearchParams(location.search);
  const producto = TechNova.productoPorId(parametros.get("id"));

  const detalle = document.getElementById("detalleProducto");
  const noEncontrado = document.getElementById("productoNoEncontrado");

  // Si el identificador no existe se muestra un mensaje amigable.
  if (!producto) {
    if (detalle) detalle.classList.add("oculto");
    if (noEncontrado) noEncontrado.classList.remove("oculto");
    return;
  }

  document.title = `${producto.nombre} | TechNova`;

  // ------------------------- Datos principales -------------------------
  document.getElementById("migaCategoria").textContent = TechNova.categoriaNombre(producto.categoria);
  document.getElementById("migaCategoria").href = `catalogo.html?categoria=${producto.categoria}`;
  document.getElementById("migaNombre").textContent = producto.nombre;
  document.getElementById("categoriaProducto").textContent = TechNova.categoriaNombre(producto.categoria);
  document.getElementById("nombreProducto").textContent = producto.nombre;
  document.getElementById("descripcionProducto").textContent = producto.descripcion;

  const valoracion = document.getElementById("valoracionProducto");
  valoracion.innerHTML = `
    <span class="valoracion__estrellas">${TechNova.estrellas(producto.rating)}</span>
    <span class="valoracion__numero">${producto.rating} de 5</span>
  `;

  document.getElementById("precioProducto").textContent = TechNova.formatoMoneda(producto.precio);
  const precioAnterior = document.getElementById("precioAnteriorProducto");
  const descuento = document.getElementById("descuentoProducto");
  if (producto.precioAnterior) {
    precioAnterior.textContent = TechNova.formatoMoneda(producto.precioAnterior);
    const porcentaje = Math.round((1 - producto.precio / producto.precioAnterior) * 100);
    descuento.textContent = `-${porcentaje}%`;
  } else {
    precioAnterior.classList.add("oculto");
    descuento.classList.add("oculto");
  }

  const stock = document.getElementById("stockProducto");
  stock.innerHTML =
    producto.stock > 0
      ? `<i class="fa-solid fa-circle-check"></i> Disponible: ${producto.stock} unidades`
      : '<i class="fa-solid fa-circle-xmark"></i> Agotado';
  stock.classList.add(producto.stock > 0 ? "detalle__stock--ok" : "detalle__stock--agotado");

  // ----------------------------- Galería ------------------------------
  const imagenPrincipal = document.getElementById("imagenPrincipal");
  const contenedorMiniaturas = document.getElementById("miniaturas");
  imagenPrincipal.src = producto.galeria[0];
  imagenPrincipal.alt = producto.nombre;

  contenedorMiniaturas.innerHTML = producto.galeria
    .map(
      (ruta, indice) => `
        <button class="miniatura ${indice === 0 ? "activa" : ""}" type="button" data-imagen="${ruta}" aria-label="Vista ${indice + 1} de ${producto.nombre}">
          <img src="${ruta}" alt="" width="90" height="90">
        </button>
      `
    )
    .join("");

  contenedorMiniaturas.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-imagen]");
    if (!boton) return;
    imagenPrincipal.src = boton.dataset.imagen;
    contenedorMiniaturas.querySelectorAll(".miniatura").forEach((miniatura) => {
      miniatura.classList.toggle("activa", miniatura === boton);
    });
  });

  // --------------------------- Especificaciones -----------------------
  const tabla = document.getElementById("tablaEspecificaciones");
  tabla.innerHTML = producto.especificaciones
    .map(
      (fila) => `
        <tr>
          <th scope="row">${fila.etiqueta}</th>
          <td>${fila.valor}</td>
        </tr>
      `
    )
    .join("");

  // ------------------------- Cantidad y acciones ----------------------
  const cantidad = document.getElementById("cantidad");
  cantidad.max = producto.stock;
  cantidad.value = 1;

  const ajustar = (valor) => {
    const nueva = Math.max(1, Math.min(Number(valor), producto.stock));
    cantidad.value = nueva;
  };

  document.getElementById("disminuirCantidad").addEventListener("click", () => ajustar(Number(cantidad.value) - 1));
  document.getElementById("aumentarCantidad").addEventListener("click", () => ajustar(Number(cantidad.value) + 1));
  cantidad.addEventListener("change", () => ajustar(cantidad.value));

  const agregarDetalle = document.getElementById("agregarDetalle");
  agregarDetalle.addEventListener("click", () => {
    TechNova.agregarAlCarrito(producto.id, Number(cantidad.value));
  });

  document.getElementById("comprarAhora").addEventListener("click", () => {
    TechNova.agregarAlCarrito(producto.id, Number(cantidad.value));
    setTimeout(() => (location.href = "carrito.html"), 500);
  });

  // El botón de favoritos usa la misma delegación de comun.js.
  const favorito = document.getElementById("favoritoDetalle");
  favorito.dataset.favorito = producto.id;
  TechNova.actualizarBotonesFavoritos();

  // ------------------------- Productos relacionados -------------------
  const relacionados = document.getElementById("productosRelacionados");
  let lista = PRODUCTOS.filter(
    (elemento) => elemento.categoria === producto.categoria && elemento.id !== producto.id
  );

  // Si la categoría tiene pocos productos se completan con destacados.
  if (lista.length < 3) {
    const extra = PRODUCTOS.filter(
      (elemento) => elemento.id !== producto.id && !lista.includes(elemento) && elemento.destacado
    );
    lista = lista.concat(extra);
  }
  relacionados.innerHTML = lista.slice(0, 3).map(TechNova.crearTarjetaProducto).join("");
  TechNova.actualizarBotonesFavoritos();
});
