document.addEventListener("DOMContentLoaded", function () {
  // Buscamos los controles del formulario por sus identificadores.
  const formulario = document.getElementById("form-perfil");
  const campoNombre = document.getElementById("nombre");
  const campoCorreo = document.getElementById("correo");
  const campoDisponibilidad = document.getElementById("disponibilidad");
  const campoSueno = document.getElementById("horas-sueno");
  const campoCompromisoNombre = document.getElementById("compromiso-nombre");
  const campoCompromisoHoras = document.getElementById("compromiso-horas");
  const botonAgregar = document.getElementById("agregar-compromiso");
  const listaCompromisos = document.getElementById("lista-compromisos");
  const campoBiografia = document.getElementById("biografia");
  const contadorBiografia = document.getElementById("contador-biografia");
  const textoPresupuesto = document.getElementById("minutos-disponibles");
  const mensajes = document.getElementById("mensajes-perfil");

  // Leemos el perfil guardado; si todavía no existe, usamos un objeto vacío.
  const perfilGuardado = JSON.parse(localStorage.getItem("calendayPerfil") || "{}");
  let compromisos = perfilGuardado.compromisos || [];

  // Un perfil antiguo solo tenía el total de horas: lo mostramos como un compromiso.
  if (!perfilGuardado.compromisos && perfilGuardado.horasCompromisos > 0) {
    compromisos = [{ nombre: "Compromisos fijos", horas: perfilGuardado.horasCompromisos }];
  }

  // Colocamos en el formulario los datos guardados anteriormente.
  campoNombre.value = perfilGuardado.nombre || "";
  campoCorreo.value = perfilGuardado.correo || "";
  campoBiografia.value = perfilGuardado.biografia || "";
  if (perfilGuardado.disponibilidad !== undefined) {
    campoDisponibilidad.value = perfilGuardado.disponibilidad;
  }
  if (perfilGuardado.horasSueno !== undefined) campoSueno.value = perfilGuardado.horasSueno;

  // Suma las horas de todos los compromisos.
  function totalCompromisos() {
    let total = 0;
    compromisos.forEach(function (compromiso) {
      total += compromiso.horas;
    });
    return total;
  }

  // Calcula el saldo restando sueño y compromisos de los 1.440 minutos del día.
  function actualizarPresupuesto() {
    const saldo = 1440 - Number(campoSueno.value) * 60 - totalCompromisos() * 60;
    textoPresupuesto.textContent = `${saldo} minutos`;
  }

  // Dibuja la lista de compromisos y actualiza el saldo.
  function mostrarCompromisos() {
    listaCompromisos.replaceChildren();

    compromisos.forEach(function (compromiso, indice) {
      const elemento = document.createElement("li");
      const texto = document.createElement("span");
      const botonEliminar = document.createElement("button");

      texto.textContent = `${compromiso.nombre}: ${compromiso.horas} h`;
      botonEliminar.type = "button";
      botonEliminar.textContent = "Eliminar";
      botonEliminar.addEventListener("click", function () {
        compromisos.splice(indice, 1);
        mostrarCompromisos();
        mensajes.textContent = "Compromiso eliminado. Guarda el perfil para conservar el cambio.";
      });

      elemento.append(texto, botonEliminar);
      listaCompromisos.appendChild(elemento);
    });

    actualizarPresupuesto();
  }

  botonAgregar.addEventListener("click", function () {
    const nombre = campoCompromisoNombre.value.trim();
    const horas = Number(campoCompromisoHoras.value);

    if (nombre === "" || horas <= 0) {
      mensajes.textContent = "Escribe el compromiso y sus horas.";
      return;
    }

    if (Number(campoSueno.value) + totalCompromisos() + horas > 24) {
      mensajes.textContent = "El sueño y los compromisos no pueden superar 24 horas en total.";
      return;
    }

    compromisos.push({ nombre: nombre, horas: horas });
    campoCompromisoNombre.value = "";
    campoCompromisoHoras.value = "";
    mostrarCompromisos();
    mensajes.textContent = "Compromiso agregado. Guarda el perfil para conservar el cambio.";
  });

  function actualizarContadorBiografia() {
    contadorBiografia.textContent = `${campoBiografia.value.length}/200 caracteres`;
  }

  // Muestra el resumen de la semana actual.
  function mostrarResumen() {
    const actividades = JSON.parse(localStorage.getItem("calendayActividades") || "[]");
    const proposito = JSON.parse(localStorage.getItem("calendayProposito") || "{}");
    const prioridades = proposito.prioridades || [];
    const semana = obtenerSemanaActual();
    let cantidad = 0;
    let planeados = 0;
    let registrados = 0;

    actividades.forEach(function (actividad) {
      if (actividad.fecha >= fechaComoTexto(semana.lunes) &&
          actividad.fecha <= fechaComoTexto(semana.domingo)) {
        cantidad += 1;
        planeados += actividad.minutosPlaneados;
        registrados += actividad.minutosRegistrados;
      }
    });

    document.getElementById("num-actividades").textContent = cantidad;
    document.getElementById("num-prioridades").textContent = prioridades.length;
    document.getElementById("num-planeados").textContent = planeados;
    document.getElementById("num-registrados").textContent = registrados;
  }

  campoSueno.addEventListener("input", actualizarPresupuesto);
  campoBiografia.addEventListener("input", actualizarContadorBiografia);

  // Guardamos el perfil cuando se envía el formulario.
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mensajes.textContent = "";

    if (!formulario.reportValidity()) return;

    const nombre = campoNombre.value.trim();
    const correo = campoCorreo.value.trim().toLowerCase();
    const horasSueno = Number(campoSueno.value);

    if (nombre === "") {
      mensajes.textContent = "Escribe tu nombre.";
      return;
    }

    if (horasSueno + totalCompromisos() > 24) {
      mensajes.textContent = "El sueño y los compromisos no pueden superar 24 horas en total.";
      return;
    }

    const perfil = {
      nombre: nombre,
      correo: correo,
      disponibilidad: Number(campoDisponibilidad.value),
      horasSueno: horasSueno,
      horasCompromisos: totalCompromisos(),
      compromisos: compromisos,
      biografia: campoBiografia.value.trim()
    };
    localStorage.setItem("calendayPerfil", JSON.stringify(perfil));

    // El nombre y el correo también se actualizan en la cuenta para iniciar sesión.
    const cuenta = JSON.parse(localStorage.getItem("calendayCuenta") || "null");
    if (cuenta) {
      cuenta.nombre = nombre;
      cuenta.correo = correo;
      localStorage.setItem("calendayCuenta", JSON.stringify(cuenta));
    }

    mostrarUsuario();
    mensajes.textContent = "Perfil guardado correctamente en este navegador.";
  });

  mostrarCompromisos();
  actualizarContadorBiografia();
  mostrarResumen();
});
