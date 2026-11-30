document.addEventListener("DOMContentLoaded", function () {
  // Buscamos los controles del formulario por sus identificadores.
  const formulario = document.getElementById("form-perfil");
  const campoNombre = document.getElementById("nombre");
  const campoCorreo = document.getElementById("correo");
  const campoDisponibilidad = document.getElementById("disponibilidad");
  const campoSueno = document.getElementById("horas-sueno");
  const campoCompromisos = document.getElementById("horas-compromisos");
  const campoBiografia = document.getElementById("biografia");
  const contadorBiografia = document.getElementById("contador-biografia");
  const textoPresupuesto = document.getElementById("minutos-disponibles");
  const mensajes = document.getElementById("mensajes-perfil");

  // Leemos el perfil guardado; si todavía no existe, usamos un objeto vacío
  const perfilGuardado = JSON.parse(localStorage.getItem("calendayPerfil") || "{}");

  // Colocamos en el formulario los datos guardados anteriormente.
  if (perfilGuardado.nombre) campoNombre.value = perfilGuardado.nombre;
  if (perfilGuardado.correo) campoCorreo.value = perfilGuardado.correo;
  if (perfilGuardado.disponibilidad !== undefined) {
    campoDisponibilidad.value = perfilGuardado.disponibilidad;
  }
  if (perfilGuardado.horasSueno !== undefined) campoSueno.value = perfilGuardado.horasSueno;
  if (perfilGuardado.horasCompromisos !== undefined) {
    campoCompromisos.value = perfilGuardado.horasCompromisos;
  }
  if (perfilGuardado.biografia) campoBiografia.value = perfilGuardado.biografia;

  // Calcula el saldo restando sueño y compromisos de los 1.440 minutos del día.
  function actualizarPresupuesto() {
    const minutosSueno = Number(campoSueno.value || 0) * 60;
    const minutosCompromisos = Number(campoCompromisos.value || 0) * 60;
    const saldo = 1440 - minutosSueno - minutosCompromisos;

    textoPresupuesto.textContent = `${saldo} minutos`;
  }

  // Actualiza el contador para mostrar cuántos caracteres quedan en la biografía.
  function actualizarContadorBiografia() {
    contadorBiografia.textContent = `${campoBiografia.value.length}/200 caracteres`;
  }

  // Actualizamos los resultados al abrir la página y cuando cambian las horas.
  actualizarPresupuesto();
  actualizarContadorBiografia();
  campoSueno.addEventListener("input", actualizarPresupuesto);
  campoCompromisos.addEventListener("input", actualizarPresupuesto);
  campoBiografia.addEventListener("input", actualizarContadorBiografia);

  // Guardamos el perfil y mostramos un mensaje cuando se envía el formulario.
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mensajes.textContent = "";

    // Primero comprobamos los campos marcados como obligatorios en el HTML.
    if (!formulario.reportValidity()) return;

    const horasSueno = Number(campoSueno.value);
    const horasCompromisos = Number(campoCompromisos.value);

    // Las horas de sueño y compromisos juntas no pueden superar un día completo.
    if (horasSueno + horasCompromisos > 24) {
      mensajes.textContent = "El sueño y los compromisos no pueden superar 24 horas en total.";
      return;
    }

    // Reunimos los valores del formulario en un objeto fácil de guardar.
    const perfil = {
      nombre: campoNombre.value.trim(),
      correo: campoCorreo.value.trim(),
      disponibilidad: Number(campoDisponibilidad.value),
      horasSueno: horasSueno,
      horasCompromisos: horasCompromisos,
      biografia: campoBiografia.value.trim()
    };

    // Convertimos el objeto a texto para poder almacenarlo en localStorage.
    localStorage.setItem("calendayPerfil", JSON.stringify(perfil));
    actualizarPresupuesto();
    mensajes.textContent = "Perfil guardado correctamente en este navegador.";
  });
});
