/* =========================================================
   CARRITO - TechNova
   Muestra los productos guardados en localStorage, permite
   cambiar cantidades, quitar artículos y ver el resumen.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("listaCarrito");
  const contenido = document.getElementById("carritoContenido");
  const vacio = document.getElementById("carritoVacio");
  const botonVaciar = document.getElementById("vaciarCarrito");
  const botonPagar = document.getElementById("irPagar");

  // Dibuja un artículo del carrito.
  function filaItem(producto) {
    return `
      <article class="item-carrito" data-id="${producto.id}">
        <a class="item-carrito__imagen" href="producto.html?id=${producto.id}">
          <img src="${producto.imagen}" alt="${producto.nombre}" width="140" height="140" loading="lazy">
        </a>
        <div class="item-carrito__info">
          <span class="producto__categoria">${TechNova.categoriaNombre(producto.categoria)}</span>
          <h3><a href="producto.html?id=${producto.id}">${producto.nombre}</a></h3>
          <p class="item-carrito__precio">${TechNova.formatoMoneda(producto.precio)} c/u</p>
          <div class="item-carrito__acciones">
            <div class="cantidad cantidad--pequena">
              <button type="button" data-menos="${producto.id}" aria-label="Disminuir cantidad">
                <i class="fa-solid fa-minus"></i>
              </button>
              <input type="number" value="${producto.cantidad}" min="1" max="${producto.stock}"
                     data-cantidad="${producto.id}" aria-label="Cantidad de ${producto.nombre}">
              <button type="button" data-mas="${producto.id}" aria-label="Aumentar cantidad">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
            <button type="button" class="boton-texto boton-texto--rojo" data-quitar="${producto.id}">
              <i class="fa-regular fa-trash-can"></i> Quitar
            </button>
          </div>
        </div>
        <div class="item-carrito__subtotal">${TechNova.formatoMoneda(producto.subtotal)}</div>
      </article>
    `;
  }

  // Actualiza la lista, el resumen y los estados vacíos.
  function renderizar() {
    const resumen = TechNova.calcularResumen();
    const hayProductos = resumen.items.length > 0;

    if (contenido) contenido.classList.toggle("oculto", !hayProductos);
    if (vacio) vacio.classList.toggle("oculto", hayProductos);

    if (!hayProductos) {
      if (lista) lista.innerHTML = "";
      return;
    }

    lista.innerHTML = resumen.items.map(filaItem).join("");

    document.getElementById("resumenSubtotal").textContent = TechNova.formatoMoneda(resumen.subtotal);
    document.getElementById("resumenDescuento").textContent = "-" + TechNova.formatoMoneda(resumen.descuento);
    document.getElementById("resumenEnvio").textContent =
      resumen.envio === 0 ? "Gratis" : TechNova.formatoMoneda(resumen.envio);
    document.getElementById("resumenTotal").textContent = TechNova.formatoMoneda(resumen.total);
    document.getElementById("filaDescuento").classList.toggle("oculto", resumen.descuento === 0);

    // Nota informativa sobre el envío gratis.
    const notaEnvio = document.getElementById("notaEnvio");
    if (notaEnvio) {
      const falta = 300 - (resumen.subtotal - resumen.descuento);
      notaEnvio.textContent =
        resumen.envio === 0
          ? "¡Felicidades! Tu envío es gratis."
          : `Agrega ${TechNova.formatoMoneda(falta)} más y obtén envío gratis.`;
    }
  }

  // Botones +, - y quitar dentro de la lista.
  if (lista) {
    lista.addEventListener("click", (evento) => {
      const mas = evento.target.closest("[data-mas]");
      const menos = evento.target.closest("[data-menos]");
      const quitar = evento.target.closest("[data-quitar]");

      if (mas) {
        const id = Number(mas.dataset.mas);
        const actual = TechNova.obtenerCarrito().find((item) => item.id === id);
        if (actual) TechNova.cambiarCantidad(id, actual.cantidad + 1);
        renderizar();
      } else if (menos) {
        const id = Number(menos.dataset.menos);
        const actual = TechNova.obtenerCarrito().find((item) => item.id === id);
        if (actual) TechNova.cambiarCantidad(id, actual.cantidad - 1);
        renderizar();
      } else if (quitar) {
        const id = Number(quitar.dataset.quitar);
        const producto = TechNova.productoPorId(id);
        TechNova.quitarDelCarrito(id);
        TechNova.aviso("Producto eliminado", producto ? producto.nombre : "", "info");
        renderizar();
      }
    });

    // Cambio manual del número de cantidad.
    lista.addEventListener("change", (evento) => {
      if (!evento.target.matches("[data-cantidad]")) return;
      const id = Number(evento.target.dataset.cantidad);
      TechNova.cambiarCantidad(id, evento.target.value);
      renderizar();
    });
  }

  // Vaciar el carrito con confirmación.
  if (botonVaciar) {
    botonVaciar.addEventListener("click", () => {
      if (window.Swal) {
        Swal.fire({
          title: "¿Vaciar el carrito?",
          text: "Se eliminarán todos los productos agregados.",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Sí, vaciar",
          cancelButtonText: "Cancelar",
          confirmButtonColor: "#DC2626",
          cancelButtonColor: "#64748B"
        }).then((resultado) => {
          if (resultado.isConfirmed) {
            TechNova.vaciarCarrito();
            renderizar();
            TechNova.aviso("Carrito vaciado", "Ya puedes seguir comprando", "info");
          }
        });
      } else {
        TechNova.vaciarCarrito();
        renderizar();
      }
    });
  }

  // Ir a la pantalla de pago (simulada).
  if (botonPagar) {
    botonPagar.addEventListener("click", () => {
      if (TechNova.calcularResumen().items.length === 0) return;
      location.href = "checkout.html";
    });
  }

  renderizar();
});
