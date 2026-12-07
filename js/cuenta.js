/* =========================================================
   CUENTA - TechNova
   Simula el registro e inicio de sesión de un usuario.
   La contraseña NO se guarda: solo se conserva el nombre y el
   correo en localStorage, ya que se trata de un proyecto
   académico sin autenticación real.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const pestanas = document.getElementById("pestanasCuenta");
  const panelLogin = document.getElementById("formLogin");
  const panelRegistro = document.getElementById("formRegistro");
  const perfil = document.getElementById("panelPerfil");
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]{3,60}$/;

  // Muestra una pestaña y oculta la otra.
  function mostrarPestana(nombre) {
    if (!pestanas) return;
    pestanas.querySelectorAll("[data-pestana]").forEach((boton) => {
      boton.classList.toggle("activa", boton.dataset.pestana === nombre);
    });
    if (panelLogin) panelLogin.classList.toggle("oculto", nombre !== "login");
    if (panelRegistro) panelRegistro.classList.toggle("oculto", nombre !== "registro");
  }

  // Aplica el estado de la sesión: perfil o formularios.
  function aplicarSesion() {
    const usuario = TechNova.obtenerUsuario();
    if (usuario) {
      if (perfil) perfil.classList.remove("oculto");
      if (pestanas) pestanas.classList.add("oculto");
      if (panelLogin) panelLogin.classList.add("oculto");
      if (panelRegistro) panelRegistro.classList.add("oculto");

      const nombre = document.getElementById("perfilNombre");
      const correo = document.getElementById("perfilEmail");
      const inicial = document.getElementById("perfilInicial");
      if (nombre) nombre.textContent = usuario.nombre;
      if (correo) correo.textContent = usuario.email;
      if (inicial) inicial.textContent = usuario.nombre.charAt(0).toUpperCase();
    } else {
      if (perfil) perfil.classList.add("oculto");
      if (pestanas) pestanas.classList.remove("oculto");
      mostrarPestana("login");
    }
  }

  // Marca un campo con error y escribe el mensaje correspondiente.
  function validarCampo(input, mensaje) {
    if (!input) return true;
    const contenedor = input.closest(".campo");
    if (!contenedor) return true;
    const error = contenedor.querySelector(".error");
    contenedor.classList.toggle("campo--error", Boolean(mensaje));
    if (error) error.textContent = mensaje || "";
    return !mensaje;
  }

  function limpiarErrores(formulario) {
    formulario.querySelectorAll(".campo").forEach((campo) => {
      campo.classList.remove("campo--error");
      const error = campo.querySelector(".error");
      if (error) error.textContent = "";
    });
  }

  function capitalizar(texto) {
    return texto
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase()
      .replace(/(^|\s)\S/g, (letra) => letra.toUpperCase());
  }

  // Pestañas de inicio de sesión y registro.
  if (pestanas) {
    pestanas.addEventListener("click", (evento) => {
      const boton = evento.target.closest("[data-pestana]");
      if (boton) mostrarPestana(boton.dataset.pestana);
    });
  }

  // Botones para mostrar u ocultar la contraseña.
  document.querySelectorAll("[data-ver]").forEach((boton) => {
    boton.addEventListener("click", () => {
      const input = document.getElementById(boton.dataset.ver);
      if (!input) return;
      const visible = input.type === "text";
      input.type = visible ? "password" : "text";
      boton.innerHTML = visible
        ? '<i class="fa-regular fa-eye"></i>'
        : '<i class="fa-regular fa-eye-slash"></i>';
      boton.setAttribute("aria-label", visible ? "Mostrar contraseña" : "Ocultar contraseña");
    });
  });

  // Limpia el error del campo mientras el usuario escribe.
  document.querySelectorAll(".formulario input").forEach((input) => {
    input.addEventListener("input", () => validarCampo(input, ""));
  });

  // --------------------------- Iniciar sesión ---------------------------
  if (panelLogin) {
    panelLogin.addEventListener("submit", (evento) => {
      evento.preventDefault();
      limpiarErrores(panelLogin);

      const email = document.getElementById("loginEmail");
      const password = document.getElementById("loginPassword");
      let valido = true;

      if (!regexEmail.test(email.value.trim())) {
        valido = validarCampo(email, "Ingresa un correo electrónico válido.") && valido;
      }
      if (password.value.length < 6) {
        valido = validarCampo(password, "La contraseña debe tener al menos 6 caracteres.") && valido;
      }
      if (!valido) return;

      const correo = email.value.trim().toLowerCase();
      const registrado = TechNova.obtenerUsuariosRegistrados().find((usuario) => usuario.email === correo);
      const nombreBase = registrado ? registrado.nombre : correo.split("@")[0].replace(/[._-]/g, " ");

      TechNova.guardarUsuario({ nombre: capitalizar(nombreBase), email: correo });
      aplicarSesion();

      if (window.Swal) {
        Swal.fire({
          icon: "success",
          title: "¡Bienvenido a TechNova!",
          text: "Tu sesión se inició correctamente.",
          timer: 1800,
          showConfirmButton: false
        });
      }
    });
  }

  // ----------------------------- Registro -------------------------------
  if (panelRegistro) {
    panelRegistro.addEventListener("submit", (evento) => {
      evento.preventDefault();
      limpiarErrores(panelRegistro);

      const nombre = document.getElementById("registroNombre");
      const email = document.getElementById("registroEmail");
      const password = document.getElementById("registroPassword");
      const confirmar = document.getElementById("registroConfirmar");
      const terminos = document.getElementById("registroTerminos");
      let valido = true;

      if (!regexNombre.test(nombre.value.trim())) {
        valido = validarCampo(nombre, "Escribe tu nombre completo (solo letras).") && valido;
      }
      if (!regexEmail.test(email.value.trim())) {
        valido = validarCampo(email, "Ingresa un correo electrónico válido.") && valido;
      }
      if (password.value.length < 6) {
        valido = validarCampo(password, "Usa al menos 6 caracteres.") && valido;
      }
      if (confirmar.value !== password.value || !confirmar.value) {
        valido = validarCampo(confirmar, "Las contraseñas no coinciden.") && valido;
      }
      if (!terminos.checked) {
        valido = validarCampo(terminos, "Debes aceptar los términos para continuar.") && valido;
      }

      const correo = email.value.trim().toLowerCase();
      if (TechNova.obtenerUsuariosRegistrados().some((usuario) => usuario.email === correo)) {
        valido = validarCampo(email, "Ya existe una cuenta registrada con este correo.") && valido;
      }
      if (!valido) return;

      // Se guarda el usuario sin la contraseña por seguridad.
      TechNova.registrarUsuario({ nombre: capitalizar(nombre.value), email: correo });
      TechNova.guardarUsuario({ nombre: capitalizar(nombre.value), email: correo });
      panelRegistro.reset();
      aplicarSesion();

      if (window.Swal) {
        Swal.fire({
          icon: "success",
          title: "Cuenta creada",
          text: "Tu cuenta de TechNova está lista para usarse.",
          confirmButtonText: "Continuar",
          confirmButtonColor: "#2563EB"
        });
      }
    });
  }

  // --------------------------- Cerrar sesión ----------------------------
  const botonSalir = document.getElementById("botonSalir");
  if (botonSalir) {
    botonSalir.addEventListener("click", () => {
      TechNova.cerrarSesion();
      aplicarSesion();
      TechNova.aviso("Sesión cerrada", "Vuelve pronto por TechNova", "info");
    });
  }

  aplicarSesion();
});
