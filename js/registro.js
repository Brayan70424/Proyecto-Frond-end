document.addEventListener("DOMContentLoaded", function () {
  // Buscamos el formulario, los campos y el área de mensajes de registro.html.
  const formulario = document.getElementById("form-registro");
  const campoNombre = document.getElementById("registro-nombre");
  const campoCorreo = document.getElementById("registro-correo");
  const campoClave = document.getElementById("registro-clave");
  const campoConfirmacion = document.getElementById("registro-clave-confirmar");
  const mostrarClave = document.getElementById("mostrar-clave");
  const mensajes = document.getElementById("mensajes-registro");

  mostrarClave.addEventListener("change", function () {
    const tipoCampo = mostrarClave.checked ? "text" : "password";
    campoClave.type = tipoCampo;
    campoConfirmacion.type = tipoCampo;
  });

  });