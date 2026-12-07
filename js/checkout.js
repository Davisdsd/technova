/* =========================================================
   CHECKOUT - TechNova
   Simula la confirmación de un pedido. No se realiza ningún
   cobro real: solo se validan los datos y se muestra un número
   de pedido generado en el navegador.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formCheckout");
  const contenido = document.getElementById("checkoutContenido");
  const vacio = document.getElementById("checkoutVacio");
  const confirmacion = document.getElementById("pedidoConfirmado");
  const items = document.getElementById("itemsCheckout");
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]{3,60}$/;

  // Dibuja el resumen del pedido en la columna derecha.
  function renderizarResumen() {
    const resumen = TechNova.calcularResumen();
    const hayProductos = resumen.items.length > 0;

    if (contenido) contenido.classList.toggle("oculto", !hayProductos);
    if (vacio) vacio.classList.toggle("oculto", hayProductos);
    if (!hayProductos) return;

    items.innerHTML = resumen.items
      .map(
        (producto) => `
          <div class="resumen-item">
            <img src="${producto.imagen}" alt="" width="56" height="56">
            <div>
              <p>${producto.nombre}</p>
              <span>${producto.cantidad} x ${TechNova.formatoMoneda(producto.precio)}</span>
            </div>
            <strong>${TechNova.formatoMoneda(producto.subtotal)}</strong>
          </div>
        `
      )
      .join("");

    document.getElementById("checkoutSubtotal").textContent = TechNova.formatoMoneda(resumen.subtotal);
    document.getElementById("checkoutDescuento").textContent = "-" + TechNova.formatoMoneda(resumen.descuento);
    document.getElementById("checkoutEnvio").textContent =
      resumen.envio === 0 ? "Gratis" : TechNova.formatoMoneda(resumen.envio);
    document.getElementById("checkoutTotal").textContent = TechNova.formatoMoneda(resumen.total);
    document.getElementById("checkoutFilaDescuento").classList.toggle("oculto", resumen.descuento === 0);
  }

  // Validación de campos con mensaje debajo de cada uno.
  function validarCampo(input, mensaje) {
    if (!input) return true;
    const contenedor = input.closest(".campo");
    if (!contenedor) return true;
    const error = contenedor.querySelector(".error");
    contenedor.classList.toggle("campo--error", Boolean(mensaje));
    if (error) error.textContent = mensaje || "";
    return !mensaje;
  }

  function limpiarErrores() {
    formulario.querySelectorAll(".campo").forEach((campo) => {
      campo.classList.remove("campo--error");
      const error = campo.querySelector(".error");
      if (error) error.textContent = "";
    });
  }

  document
    .querySelectorAll("#formCheckout input, #formCheckout select, #formCheckout textarea")
    .forEach((input) => {
      input.addEventListener("input", () => validarCampo(input, ""));
      input.addEventListener("change", () => validarCampo(input, ""));
    });

  if (formulario) {
    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      limpiarErrores();

      const nombre = document.getElementById("checkoutNombre");
      const email = document.getElementById("checkoutEmail");
      const telefono = document.getElementById("checkoutTelefono");
      const direccion = document.getElementById("checkoutDireccion");
      const ciudad = document.getElementById("checkoutCiudad");
      const departamento = document.getElementById("checkoutDepartamento");
      const pago = formulario.querySelector('input[name="pago"]:checked');
      let valido = true;

      if (!regexNombre.test(nombre.value.trim())) {
        valido = validarCampo(nombre, "Escribe tu nombre completo (solo letras).") && valido;
      }
      if (!regexEmail.test(email.value.trim())) {
        valido = validarCampo(email, "Ingresa un correo electrónico válido.") && valido;
      }
      const soloDigitos = telefono.value.replace(/\D/g, "");
      if (soloDigitos.length < 7 || soloDigitos.length > 15) {
        valido = validarCampo(telefono, "Ingresa un teléfono de 7 a 15 dígitos.") && valido;
      }
      if (direccion.value.trim().length < 8) {
        valido = validarCampo(direccion, "La dirección debe tener al menos 8 caracteres.") && valido;
      }
      if (ciudad.value.trim().length < 2) {
        valido = validarCampo(ciudad, "Ingresa tu ciudad.") && valido;
      }
      if (!departamento.value) {
        valido = validarCampo(departamento, "Selecciona un departamento.") && valido;
      }
      if (!pago) {
        TechNova.aviso("Método de pago", "Selecciona una forma de pago", "warning");
        valido = false;
      }
      if (!valido) return;

      const resumen = TechNova.calcularResumen();
      if (resumen.items.length === 0) {
        renderizarResumen();
        return;
      }

      // Número de pedido simulado y guardado del último pedido.
      const codigo = "TN-" + Date.now().toString().slice(-6);
      const metodo = pago.value;
      const etiquetasPago = { tarjeta: "Tarjeta (simulada)", qr: "QR (simulado)", contraentrega: "Contra entrega" };
      const pedido = {
        codigo,
        fecha: new Date().toISOString(),
        cliente: {
          nombre: nombre.value.trim(),
          email: email.value.trim().toLowerCase(),
          telefono: telefono.value.trim(),
          direccion: direccion.value.trim(),
          ciudad: ciudad.value.trim(),
          departamento: departamento.value
        },
        metodo,
        items: resumen.items.map((producto) => ({
          id: producto.id,
          nombre: producto.nombre,
          cantidad: producto.cantidad,
          subtotal: producto.subtotal
        })),
        total: resumen.total
      };
      localStorage.setItem("technova_ultimo_pedido", JSON.stringify(pedido));

      const finalizar = () => {
        TechNova.vaciarCarrito();
        if (contenido) contenido.classList.add("oculto");
        if (confirmacion) confirmacion.classList.remove("oculto");
        document.getElementById("codigoPedido").textContent = codigo;
        document.getElementById("totalPedido").textContent = TechNova.formatoMoneda(resumen.total);
        document.getElementById("correoPedido").textContent = pedido.cliente.email;
        window.scrollTo({ top: 0, behavior: "smooth" });
      };

      if (window.Swal) {
        Swal.fire({
          icon: "success",
          title: "¡Pedido confirmado!",
          html: `<p>Tu pedido <strong>${codigo}</strong> fue registrado.</p>
                 <p>Total: <strong>${TechNova.formatoMoneda(resumen.total)}</strong></p>
                 <p class="texto-suave">Método: ${etiquetasPago[metodo] || metodo}</p>`,
          confirmButtonText: "Ver confirmación",
          confirmButtonColor: "#2563EB",
          allowOutsideClick: false
        }).then(finalizar);
      } else {
        finalizar();
      }
    });
  }

  renderizarResumen();
});
