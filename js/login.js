document.addEventListener("DOMContentLoaded", function () {
  // Buscamos el formulario, los campos y el espacio para mostrar mensajes.
  const formulario = document.getElementById("form-login");
  const campoCorreo = document.getElementById("login-correo");
  const campoClave = document.getElementById("login-clave");
  const mostrarClave = document.getElementById("mostrar-clave");
  const mensajes = document.getElementById("mensajes-login");

  // Permite ver u ocultar la contraseña mientras se escribe.
  mostrarClave.addEventListener("change", function () {
    campoClave.type = mostrarClave.checked ? "text" : "password";
  });

// Valida los datos y crea una sesión cuando coinciden con una cuenta guardada.
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mensajes.textContent = "";

// Mostramos las validaciones del HTML, por ejemplo correo y campos obligatorios.
    if (!formulario.reportValidity()) return;

    const correoIngresado = campoCorreo.value.trim().toLowerCase();
    const claveIngresada = campoClave.value;
    const cuentaGuardada = JSON.parse(localStorage.getItem("calendayCuenta") || "null");

    // La cuenta se crea en registro.js usando la misma clave de localStorage.
    if (!cuentaGuardada) {
      mensajes.textContent = "No encontramos una cuenta guardada. Regístrate primero.";
      return;
    }

    const correoCoincide = cuentaGuardada.correo.toLowerCase() === correoIngresado;
    const claveCoincide = cuentaGuardada.clave === claveIngresada;
    
    if (!correoCoincide || !claveCoincide) {
      mensajes.textContent = "El correo o la contraseña no coinciden.";
      return;
    }

    // Guardamos solo los datos necesarios para reconocer la sesión en el prototipo.
    localStorage.setItem("calendaySesion", JSON.stringify({
      correo: cuentaGuardada.correo,
      nombre: cuentaGuardada.nombre
    }));

    // Abrimos la pantalla principal cuando el acceso es correcto.
    window.location.href = "inicio.html";
   });
  });