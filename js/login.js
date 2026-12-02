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
   });

  });