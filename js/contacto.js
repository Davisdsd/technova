/* =========================================================
   CONTACTO - TechNova
   Valida el formulario de contacto y muestra una confirmación.
   No se envía un correo real: la respuesta se simula en el
   navegador con SweetAlert2.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formContacto");
  const mensaje = document.getElementById("contactoMensaje");
  const contador = document.getElementById("contadorMensaje");
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]{3,60}$/;

  // Contador de caracteres del mensaje.
  if (mensaje && contador) {
    const actualizarContador = () => {
      contador.textContent = `${mensaje.value.length}/500`;
    };
    mensaje.addEventListener("input", actualizarContador);
    actualizarContador();
  }

  function validarCampo(input, mensajeError) {
    if (!input) return true;
    const contenedor = input.closest(".campo");
    if (!contenedor) return true;
    const error = contenedor.querySelector(".error");
    contenedor.classList.toggle("campo--error", Boolean(mensajeError));
    if (error) error.textContent = mensajeError || "";
    return !mensajeError;
  }

  if (formulario) {
    formulario.querySelectorAll("input, select, textarea").forEach((input) => {
      input.addEventListener("input", () => validarCampo(input, ""));
      input.addEventListener("change", () => validarCampo(input, ""));
    });

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const nombre = document.getElementById("contactoNombre");
      const email = document.getElementById("contactoEmail");
      const asunto = document.getElementById("contactoAsunto");
      const texto = mensaje.value.trim();
      let valido = true;

      if (!regexNombre.test(nombre.value.trim())) {
        valido = validarCampo(nombre, "Escribe tu nombre completo (solo letras).") && valido;
      }
      if (!regexEmail.test(email.value.trim())) {
        valido = validarCampo(email, "Ingresa un correo electrónico válido.") && valido;
      }
      if (!asunto.value) {
        valido = validarCampo(asunto, "Selecciona un asunto.") && valido;
      }
      if (texto.length < 10) {
        valido = validarCampo(mensaje, "El mensaje debe tener al menos 10 caracteres.") && valido;
      }
      if (texto.length > 500) {
        valido = validarCampo(mensaje, "El mensaje no puede superar los 500 caracteres.") && valido;
      }
      if (!valido) return;

      // Confirmación simulada del envío.
      if (window.Swal) {
        Swal.fire({
          icon: "success",
          title: "¡Mensaje enviado!",
          html: `<p>Gracias, <strong>${nombre.value.trim()}</strong>.</p>
                 <p>Responderemos a <strong>${email.value.trim()}</strong> en un plazo de 24 a 48 horas.</p>`,
          confirmButtonText: "Entendido",
          confirmButtonColor: "#2563EB"
        });
      } else {
        alert("¡Mensaje enviado! Gracias por escribirnos.");
      }

      formulario.reset();
      formulario.querySelectorAll(".campo").forEach((campo) => campo.classList.remove("campo--error"));
      formulario.querySelectorAll(".error").forEach((error) => (error.textContent = ""));
      if (contador) contador.textContent = "0/500";
    });
  }
});
