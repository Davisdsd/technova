/* =========================================================
   FUNCIONES COMUNES - TechNova
   Este archivo agrupa la lógica que comparten todas las
   páginas: carrito, favoritos, tema claro/oscuro, formato de
   precios, avisos y la construcción de tarjetas de producto.
   ========================================================= */

const TechNova = (() => {
  // Claves utilizadas para guardar información en localStorage.
  const CLAVES = {
    carrito: "technova_carrito",
    favoritos: "technova_favoritos",
    tema: "technova_tema",
    usuario: "technova_usuario",
    usuarios: "technova_usuarios"
  };

  /* ------------------- Utilidades de almacenamiento ------------------- */
  function leer(clave, valorPorDefecto) {
    try {
      const dato = localStorage.getItem(clave);
      return dato ? JSON.parse(dato) : valorPorDefecto;
    } catch (error) {
      return valorPorDefecto;
    }
  }

  function guardar(clave, valor) {
    try {
      localStorage.setItem(clave, JSON.stringify(valor));
    } catch (error) {
      console.warn("No se pudo guardar en localStorage:", error);
    }
  }

  /* ------------------------- Formato y ayudas ------------------------- */
  // Devuelve un precio con el formato "Bs 1.234".
  function formatoMoneda(valor) {
    return "Bs " + new Intl.NumberFormat("es-BO", { maximumFractionDigits: 0 }).format(valor);
  }

  function productoPorId(id) {
    return PRODUCTOS.find((producto) => producto.id === Number(id));
  }

  function categoriaNombre(id) {
    const categoria = CATEGORIAS.find((item) => item.id === id);
    return categoria ? categoria.nombre : "General";
  }

  // Genera las estrellas de una valoración (llenas, media y vacías).
  function estrellas(rating) {
    let llenas = Math.floor(rating);
    let media = 0;
    const fraccion = rating - llenas;
    if (fraccion >= 0.75) llenas += 1;
    else if (fraccion >= 0.25) media = 1;
    const vacias = Math.max(0, 5 - llenas - media);
    return (
      '<i class="fa-solid fa-star"></i>'.repeat(llenas) +
      (media ? '<i class="fa-solid fa-star-half-stroke"></i>' : "") +
      '<i class="fa-regular fa-star"></i>'.repeat(vacias)
    );
  }

  // Aviso flotante usando SweetAlert2 (con respaldo si no está disponible).
  function aviso(titulo, texto, icono = "success") {
    if (window.Swal) {
      Swal.mixin({
        toast: true,
        position: "bottom-end",
        showConfirmButton: false,
        timer: 2400,
        timerProgressBar: true
      }).fire({ icon: icono, title: titulo, text: texto });
    } else {
      alert(titulo + (texto ? ": " + texto : ""));
    }
  }

  /* ----------------------------- Carrito ----------------------------- */
  function obtenerCarrito() {
    const carrito = leer(CLAVES.carrito, []);
    return Array.isArray(carrito) ? carrito : [];
  }

  function guardarCarrito(carrito) {
    guardar(CLAVES.carrito, carrito);
    actualizarContadores();
  }

  function agregarAlCarrito(id, cantidad = 1) {
    const producto = productoPorId(id);
    if (!producto) return;

    const carrito = obtenerCarrito();
    const existente = carrito.find((item) => item.id === producto.id);

    if (existente) {
      existente.cantidad = Math.min(existente.cantidad + cantidad, producto.stock);
    } else {
      carrito.push({ id: producto.id, cantidad: Math.min(cantidad, producto.stock) });
    }

    guardarCarrito(carrito);
    aviso("Producto agregado", producto.nombre);
  }

  function cambiarCantidad(id, cantidad) {
    let carrito = obtenerCarrito();
    const producto = productoPorId(id);
    if (!producto) return;

    const item = carrito.find((elemento) => elemento.id === Number(id));
    if (!item) return;

    item.cantidad = Math.max(0, Math.min(Number(cantidad), producto.stock));
    if (item.cantidad === 0) {
      carrito = carrito.filter((elemento) => elemento.id !== Number(id));
    }
    guardarCarrito(carrito);
  }

  function quitarDelCarrito(id) {
    const carrito = obtenerCarrito().filter((item) => item.id !== Number(id));
    guardarCarrito(carrito);
  }

  function vaciarCarrito() {
    guardarCarrito([]);
  }

  function contarCarrito() {
    return obtenerCarrito().reduce((total, item) => total + item.cantidad, 0);
  }

  // Une el carrito con los datos del producto para poder mostrarlo.
  function obtenerItemsCarrito() {
    return obtenerCarrito()
      .map((item) => {
        const producto = productoPorId(item.id);
        if (!producto) return null;
        return { ...producto, cantidad: item.cantidad, subtotal: producto.precio * item.cantidad };
      })
      .filter(Boolean);
  }

  // Calcula subtotal, descuento, envío y total del carrito.
  function calcularResumen() {
    const items = obtenerItemsCarrito();
    const subtotal = items.reduce((suma, item) => suma + item.subtotal, 0);
    const descuento = subtotal >= 1000 ? Math.round(subtotal * 0.1) : 0;
    const envio = items.length === 0 ? 0 : subtotal - descuento >= 300 ? 0 : 25;
    const total = subtotal - descuento + envio;
    const cantidad = items.reduce((suma, item) => suma + item.cantidad, 0);
    return { items, subtotal, descuento, envio, total, cantidad };
  }

  /* ---------------------------- Favoritos ---------------------------- */
  function obtenerFavoritos() {
    const favoritos = leer(CLAVES.favoritos, []);
    return Array.isArray(favoritos) ? favoritos : [];
  }

  function esFavorito(id) {
    return obtenerFavoritos().includes(Number(id));
  }

  function alternarFavorito(id) {
    const producto = productoPorId(id);
    if (!producto) return;

    let favoritos = obtenerFavoritos();
    if (favoritos.includes(producto.id)) {
      favoritos = favoritos.filter((elemento) => elemento !== producto.id);
      aviso("Eliminado de favoritos", producto.nombre, "info");
    } else {
      favoritos.push(producto.id);
      aviso("Agregado a favoritos", producto.nombre, "success");
    }
    guardar(CLAVES.favoritos, favoritos);
    actualizarContadores();
    actualizarBotonesFavoritos();
    document.dispatchEvent(new CustomEvent("technova:favoritos"));
  }

  function actualizarBotonesFavoritos() {
    document.querySelectorAll("[data-favorito]").forEach((boton) => {
      const id = Number(boton.dataset.favorito);
      const activo = esFavorito(id);
      boton.classList.toggle("activo", activo);
      boton.setAttribute("aria-pressed", activo ? "true" : "false");
      boton.innerHTML = activo
        ? '<i class="fa-solid fa-heart"></i>'
        : '<i class="fa-regular fa-heart"></i>';
    });
  }

  /* ------------------------------ Tema ------------------------------- */
  function aplicarTema() {
    const tema = localStorage.getItem(CLAVES.tema) || "claro";
    document.documentElement.dataset.tema = tema;
    const boton = document.getElementById("botonTema");
    if (boton) {
      boton.innerHTML =
        tema === "oscuro" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
      boton.setAttribute("aria-label", tema === "oscuro" ? "Activar modo claro" : "Activar modo oscuro");
    }
  }

  function alternarTema() {
    const actual = document.documentElement.dataset.tema === "oscuro" ? "oscuro" : "claro";
    const nuevo = actual === "oscuro" ? "claro" : "oscuro";
    localStorage.setItem(CLAVES.tema, nuevo);
    aplicarTema();
  }

  /* ----------------------------- Usuario ----------------------------- */
  function obtenerUsuario() {
    return leer(CLAVES.usuario, null);
  }

  function guardarUsuario(usuario) {
    guardar(CLAVES.usuario, usuario);
  }

  function cerrarSesion() {
    localStorage.removeItem(CLAVES.usuario);
  }

  function obtenerUsuariosRegistrados() {
    const usuarios = leer(CLAVES.usuarios, []);
    return Array.isArray(usuarios) ? usuarios : [];
  }

  function registrarUsuario(usuario) {
    const usuarios = obtenerUsuariosRegistrados();
    usuarios.push(usuario);
    guardar(CLAVES.usuarios, usuarios);
  }

  /* --------------------------- Tarjetas ------------------------------ */
  // Construye el HTML de una tarjeta de producto reutilizable.
  function crearTarjetaProducto(producto) {
    const etiqueta = producto.etiqueta
      ? `<span class="etiqueta etiqueta--${producto.etiqueta.toLowerCase()}">${producto.etiqueta}</span>`
      : "";

    return `
      <article class="producto" data-id="${producto.id}">
        <div class="producto__media">
          <a href="producto.html?id=${producto.id}" aria-label="Ver ${producto.nombre}">
            <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy" width="400" height="400">
          </a>
          ${etiqueta}
          <button class="boton-favorito" type="button" data-favorito="${producto.id}" aria-label="Guardar ${producto.nombre} en favoritos" aria-pressed="false">
            <i class="fa-regular fa-heart"></i>
          </button>
        </div>
        <div class="producto__cuerpo">
          <span class="producto__categoria">${categoriaNombre(producto.categoria)}</span>
          <h3 class="producto__nombre">
            <a href="producto.html?id=${producto.id}">${producto.nombre}</a>
          </h3>
          <div class="valoracion" title="Valoración ${producto.rating} de 5">
            <span class="valoracion__estrellas">${estrellas(producto.rating)}</span>
            <span class="valoracion__numero">${producto.rating}</span>
          </div>
          <div class="producto__precio">
            <span class="precio">${formatoMoneda(producto.precio)}</span>
            ${
              producto.precioAnterior
                ? `<span class="precio--antes">${formatoMoneda(producto.precioAnterior)}</span>`
                : ""
            }
          </div>
        </div>
        <button class="boton boton--primario boton--bloque" type="button" data-agregar="${producto.id}">
          <i class="fa-solid fa-cart-plus"></i> Agregar al carrito
        </button>
      </article>
    `;
  }

  /* --------------------------- Contadores ---------------------------- */
  function actualizarContadores() {
    const carrito = document.getElementById("contadorCarrito");
    const favoritos = document.getElementById("contadorFavoritos");
    const cantidadCarrito = contarCarrito();
    const cantidadFavoritos = obtenerFavoritos().length;

    if (carrito) {
      carrito.textContent = cantidadCarrito;
      carrito.classList.toggle("oculto", cantidadCarrito === 0);
    }
    if (favoritos) {
      favoritos.textContent = cantidadFavoritos;
      favoritos.classList.toggle("oculto", cantidadFavoritos === 0);
    }
  }

  /* ------------------------ Inicio del header ------------------------ */
  function iniciarHeader() {
    aplicarTema();
    actualizarContadores();
    actualizarBotonesFavoritos();

    // Marca el enlace activo según el archivo de la página actual.
    const archivo = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".navegacion a").forEach((enlace) => {
      const destino = (enlace.getAttribute("href") || "").toLowerCase();
      enlace.classList.toggle("activo", destino === archivo);
    });

    // Menú móvil.
    const botonMenu = document.getElementById("botonMenu");
    const navegacion = document.getElementById("navegacion");
    if (botonMenu && navegacion) {
      botonMenu.addEventListener("click", () => {
        const abierto = navegacion.classList.toggle("abierto");
        botonMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
        botonMenu.innerHTML = abierto
          ? '<i class="fa-solid fa-xmark"></i>'
          : '<i class="fa-solid fa-bars"></i>';
      });

      navegacion.addEventListener("click", (evento) => {
        if (evento.target.closest("a")) {
          navegacion.classList.remove("abierto");
          botonMenu.setAttribute("aria-expanded", "false");
          botonMenu.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
      });
    }

    // Botón de modo claro/oscuro.
    const botonTema = document.getElementById("botonTema");
    if (botonTema) botonTema.addEventListener("click", alternarTema);

    // Delegación de eventos: funciona también con tarjetas creadas después.
    document.addEventListener("click", (evento) => {
      const agregar = evento.target.closest("[data-agregar]");
      if (agregar) {
        evento.preventDefault();
        agregarAlCarrito(Number(agregar.dataset.agregar));
        return;
      }

      const favorito = evento.target.closest("[data-favorito]");
      if (favorito) {
        evento.preventDefault();
        alternarFavorito(Number(favorito.dataset.favorito));
      }
    });
  }

  return {
    CLAVES,
    leer,
    guardar,
    formatoMoneda,
    productoPorId,
    categoriaNombre,
    estrellas,
    aviso,
    obtenerCarrito,
    guardarCarrito,
    agregarAlCarrito,
    cambiarCantidad,
    quitarDelCarrito,
    vaciarCarrito,
    contarCarrito,
    obtenerItemsCarrito,
    calcularResumen,
    obtenerFavoritos,
    esFavorito,
    alternarFavorito,
    actualizarBotonesFavoritos,
    aplicarTema,
    alternarTema,
    obtenerUsuario,
    guardarUsuario,
    cerrarSesion,
    obtenerUsuariosRegistrados,
    registrarUsuario,
    crearTarjetaProducto,
    actualizarContadores,
    iniciarHeader
  };
})();

// Si el documento ya terminó de cargar se inicia de inmediato;
// de lo contrario se espera el evento DOMContentLoaded.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", TechNova.iniciarHeader);
} else {
  TechNova.iniciarHeader();
}
