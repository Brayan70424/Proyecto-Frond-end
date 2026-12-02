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

  // Al enviar el formulario se valida y se guarda la cuenta.
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mensajes.textContent = "";

    // Revisamos primero los campos obligatorios y el formato de correo del HTML.
    if (!formulario.reportValidity()) return;

    const nombre = campoNombre.value.trim();
    const correo = campoCorreo.value.trim().toLowerCase();
    const clave = campoClave.value;

    if (nombre === "") {
      mensajes.textContent = "Escribe tu nombre.";
      return;
    }

    if (clave !== campoConfirmacion.value) {
      mensajes.textContent = "Las contraseñas no coinciden.";
      campoConfirmacion.focus();
      return;
    }

    if (localStorage.getItem("calendayCuenta")) {
      mensajes.textContent = "Ya hay una cuenta registrada en este navegador. Inicia sesión.";
      return;
    }
    
    const cuenta = {
      nombre: nombre,
      correo: correo,
      clave: clave
    };
    localStorage.setItem("calendayCuenta", JSON.stringify(cuenta));

    if (!localStorage.getItem("calendayPerfil")) {
      const perfil = {
        nombre: nombre,
        correo: correo,
        disponibilidad: 40,
        horasSueno: 8,
        horasCompromisos: 0,
        compromisos: [],
        biografia: ""
      };
      localStorage.setItem("calendayPerfil", JSON.stringify(perfil));
    }

    localStorage.setItem("calendaySesion", JSON.stringify({
      correo: correo,
      nombre: nombre
    }));
    window.location.href = "perfil.html";
  });
});