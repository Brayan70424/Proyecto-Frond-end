document.addEventListener("DOMContentLoaded", function () {
  // Buscamos los controles y las áreas de contenido de la página.
  const formulario = document.getElementById("form-actividad");
  const campoNombre = document.getElementById("act-nombre");
  const campoFecha = document.getElementById("act-fecha");
  const campoHoraInicio = document.getElementById("act-hora-inicio");
  const campoHoraFin = document.getElementById("act-hora-fin");
  const campoMinutosRegistrados = document.getElementById("act-min-registrados");
  const campoCategoria = document.getElementById("act-categoria");
  const campoPrioridad = document.getElementById("act-prioridad");
  const campoNotas = document.getElementById("act-notas");
  const listaActividades = document.getElementById("lista-actividades");
  const agendaDias = document.getElementById("agenda-dias");
  const rangoAgenda = document.querySelector("#agenda > time");
  const mensajes = document.getElementById("mensajes-actividad");
  const filtroCategoria = document.getElementById("filtro-categoria");
  const filtroPrioridad = document.getElementById("filtro-prioridad");
  const filtroFecha = document.getElementById("filtro-fecha");
  const campoBuscar = document.getElementById("buscar");
  const botonGuardar = document.getElementById("agregar-actividad");
  const botonCancelar = document.getElementById("cancelar-edicion");

  // Guarda el id de la actividad que se está editando. Vacío si es nueva.
  let idEditando = "";

  // Cargamos la lista guardada o usamos una lista vacía al entrar por primera vez.
  let actividades = JSON.parse(localStorage.getItem("calendayActividades") || "[]");
  if (!Array.isArray(actividades)) actividades = [];

  const semana = obtenerSemanaActual();
  const fechaLunes = fechaComoTexto(semana.lunes);
  const fechaDomingo = fechaComoTexto(semana.domingo);

  // Muestra las fechas de lunes a domingo en el encabezado y en la agenda.
  function mostrarRangoSemana() {
    const opciones = { day: "numeric", month: "short" };
    const inicio = new Intl.DateTimeFormat("es-CO", opciones).format(semana.lunes);
    const fin = new Intl.DateTimeFormat("es-CO", opciones).format(semana.domingo);
    const rango = `${inicio} - ${fin} ${semana.domingo.getFullYear()}`;
    rangoAgenda.textContent = rango;
  }

  // Llena los selectores de prioridad con las prioridades creadas en el paso anterior.
  function cargarPrioridades() {
    const datosProposito = JSON.parse(localStorage.getItem("calendayProposito") || "{}");
    const prioridades = Array.isArray(datosProposito.prioridades)
      ? datosProposito.prioridades
      : [];

    if (prioridades.length < 2) {
      mensajes.textContent = "Define al menos dos prioridades en la página Propósito.";
    }

    const filtroElegido = filtroPrioridad.value;
    campoPrioridad.replaceChildren(new Option("Selecciona una prioridad", ""));
    filtroPrioridad.replaceChildren(new Option("Todas", ""));

    prioridades.forEach(function (prioridad) {
      campoPrioridad.add(new Option(prioridad, prioridad));
      filtroPrioridad.add(new Option(prioridad, prioridad));
    });
    filtroPrioridad.value = filtroElegido;
  }

  // Prepara la fecha del formulario y limita la captura a la semana visible.
  function prepararCampoFecha() {
    campoFecha.min = fechaLunes;
    campoFecha.max = fechaDomingo;

    if (!campoFecha.value || campoFecha.value < fechaLunes || campoFecha.value > fechaDomingo) {
      campoFecha.value = fechaComoTexto(new Date());
    }
  }

  // Convierte una hora HH:MM a minutos desde la medianoche para poder compararla.
  function horaEnMinutos(hora) {
    const partes = hora.split(":");
    return Number(partes[0]) * 60 + Number(partes[1]);
  }

  // Guarda todas las actividades en el almacenamiento local del navegador.
  function guardarActividades() {
    localStorage.setItem("calendayActividades", JSON.stringify(actividades));
  }

  // Dibuja los siete días de la semana y muestra qué actividades tiene cada día.
  function mostrarAgenda() {
    agendaDias.replaceChildren();

    for (let numeroDia = 0; numeroDia < 7; numeroDia += 1) {
      const fecha = new Date(semana.lunes);
      fecha.setDate(semana.lunes.getDate() + numeroDia);
      const fechaTexto = fechaComoTexto(fecha);
      const actividadesDelDia = actividades.filter(function (actividad) {
        return actividad.fecha === fechaTexto;
      });

      const elemento = document.createElement("li");
      const nombreDia = document.createElement("strong");
      const numero = document.createElement("span");
      const resumen = document.createElement("p");

      nombreDia.textContent = new Intl.DateTimeFormat("es-CO", { weekday: "short" })
        .format(fecha)
        .replace(".", "");
      numero.textContent = String(fecha.getDate());
      elemento.dataset.fecha = fechaTexto;

      if (fechaTexto === fechaComoTexto(new Date())) elemento.classList.add("hoy");

      if (actividadesDelDia.length === 0) {
        resumen.textContent = "Espacio para lo que surja";
      } else {
        resumen.textContent = actividadesDelDia
          .map(function (actividad) {
            return `${actividad.horaInicio} ${actividad.nombre}`;
          })
          .join(" · ");
      }

      elemento.append(nombreDia, numero, resumen);
      agendaDias.appendChild(elemento);
    }
  }

  // Muestra las actividades de esta semana que coinciden con los filtros elegidos.
  function mostrarActividades() {
    listaActividades.replaceChildren();

    const actividadesFiltradas = actividades
      .filter(function (actividad) {
        return actividad.fecha >= fechaLunes && actividad.fecha <= fechaDomingo;
      })
      .filter(function (actividad) {
        return !filtroCategoria.value || actividad.categoria === filtroCategoria.value;
      })
      .filter(function (actividad) {
        return !filtroPrioridad.value || actividad.prioridad === filtroPrioridad.value;
      })
      .filter(function (actividad) {
        return !filtroFecha.value || actividad.fecha === filtroFecha.value;
      })
      .filter(function (actividad) {
        const texto = campoBuscar.value.trim().toLowerCase();
        return actividad.nombre.toLowerCase().includes(texto);
      })
      .sort(function (primera, segunda) {
        return primera.fecha.localeCompare(segunda.fecha) ||
          primera.horaInicio.localeCompare(segunda.horaInicio);
      });

    if (actividadesFiltradas.length === 0) {
      const vacio = document.createElement("li");
      vacio.textContent = "No hay actividades que coincidan con estos filtros.";
      listaActividades.appendChild(vacio);
      return;
    }

    actividadesFiltradas.forEach(function (actividad) {
      const elemento = document.createElement("li");
      const detalle = document.createElement("p");
      const botonEditar = document.createElement("button");
      const botonDuplicar = document.createElement("button");
      const botonEliminar = document.createElement("button");
      const fechaLegible = new Intl.DateTimeFormat("es-CO", {
        day: "numeric",
        month: "short"
      }).format(new Date(`${actividad.fecha}T12:00:00`));

      detalle.textContent = `${actividad.nombre} · ${fechaLegible} · ${actividad.horaInicio}-${actividad.horaFin} · ${actividad.minutosPlaneados} min planeados · ${actividad.minutosRegistrados} min registrados · Categoría ${actividad.categoria} · Prioridad: ${actividad.prioridad}`;
      elemento.appendChild(detalle);

      if (actividad.notas) {
        const notas = document.createElement("p");
        notas.textContent = `Nota: ${actividad.notas}`;
        elemento.appendChild(notas);
      }

      botonEditar.type = "button";
      botonEditar.textContent = "Editar";
      botonEditar.addEventListener("click", function () {
        llenarFormulario(actividad);
        idEditando = actividad.id;
        botonGuardar.textContent = "Guardar cambios";
        botonCancelar.hidden = false;
        mensajes.textContent = "Editando la actividad. Cambia lo que necesites y guarda.";
      });

      // Duplicar copia los datos en el formulario para cambiar solo la fecha o la hora.
      botonDuplicar.type = "button";
      botonDuplicar.textContent = "Duplicar";
      botonDuplicar.addEventListener("click", function () {
        limpiarFormulario();
        llenarFormulario(actividad);
        campoMinutosRegistrados.value = 0;
        mensajes.textContent = "Copia lista. Cambia la fecha o las horas y agrégala.";
      });

      botonEliminar.type = "button";
      botonEliminar.textContent = "Eliminar";
      botonEliminar.addEventListener("click", function () {
        if (!window.confirm("¿Eliminar esta actividad?")) return;
        if (idEditando === actividad.id) limpiarFormulario();
        actividades = actividades.filter(function (elementoActividad) {
          return elementoActividad.id !== actividad.id;
        });
        guardarActividades();
        actualizarPantalla();
      });

      elemento.append(botonEditar, botonDuplicar, botonEliminar);
      listaActividades.appendChild(elemento);
    });
  }

  // Pone en el formulario los datos de una actividad.
  function llenarFormulario(actividad) {
    campoNombre.value = actividad.nombre;
    campoFecha.value = actividad.fecha;
    campoHoraInicio.value = actividad.horaInicio;
    campoHoraFin.value = actividad.horaFin;
    campoMinutosRegistrados.value = actividad.minutosRegistrados;
    campoCategoria.value = actividad.categoria;
    campoPrioridad.value = actividad.prioridad;
    campoNotas.value = actividad.notas;
    prepararCampoFecha();
    campoNombre.focus();
  }

  // Deja el formulario listo para una actividad nueva.
  function limpiarFormulario() {
    formulario.reset();
    prepararCampoFecha();
    idEditando = "";
    botonGuardar.textContent = "+ Agregar actividad";
    botonCancelar.hidden = true;
  }

  botonCancelar.addEventListener("click", function () {
    limpiarFormulario();
    mensajes.textContent = "";
  });

  // Actualiza juntas la agenda y la lista para que siempre muestren los mismos datos.
  function actualizarPantalla() {
    mostrarAgenda();
    mostrarActividades();
  }

  // Revisa el formulario, evita cruces de horario y guarda una actividad válida.
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mensajes.textContent = "";

    if (!formulario.reportValidity()) return;

    const inicio = horaEnMinutos(campoHoraInicio.value);
    const fin = horaEnMinutos(campoHoraFin.value);
    const minutosPlaneados = fin - inicio;
    const minutosRegistrados = Number(campoMinutosRegistrados.value || 0);

    if (campoNombre.value.trim() === "") {
      mensajes.textContent = "Escribe el nombre de la actividad.";
      return;
    }

    if (minutosPlaneados <= 0) {
      mensajes.textContent = "La hora final debe ser posterior a la hora de inicio.";
      return;
    }

    if (minutosRegistrados < 0 || minutosRegistrados > 1440) {
      mensajes.textContent = "Los minutos registrados deben estar entre 0 y 1440.";
      return;
    }

    if (campoFecha.value < fechaLunes || campoFecha.value > fechaDomingo) {
      mensajes.textContent = "Elige una fecha dentro de la semana que aparece en la agenda.";
      return;
    }

    // Dos actividades se cruzan cuando una empieza antes de que termine la otra.
    const existeCruce = actividades.some(function (actividad) {
      if (actividad.fecha !== campoFecha.value || actividad.id === idEditando) return false;

      const inicioExistente = horaEnMinutos(actividad.horaInicio);
      const finExistente = horaEnMinutos(actividad.horaFin);
      return inicio < finExistente && fin > inicioExistente;
    });

    if (existeCruce) {
      mensajes.textContent = "Hay un cruce de horario ese día. Cambia la fecha o las horas.";
      return;
    }
    const actividadNueva = {
      id: idEditando || String(Date.now()),
      nombre: campoNombre.value.trim(),
      fecha: campoFecha.value,
      horaInicio: campoHoraInicio.value,
      horaFin: campoHoraFin.value,
      minutosPlaneados: minutosPlaneados,
      minutosRegistrados: minutosRegistrados,
      categoria: campoCategoria.value,
      prioridad: campoPrioridad.value,
      notas: campoNotas.value.trim()
    };

    // Si se está editando, se reemplaza la actividad; si no, se agrega.
    if (idEditando) {
      actividades = actividades.map(function (actividad) {
        return actividad.id === idEditando ? actividadNueva : actividad;
      });
      mensajes.textContent = "Cambios guardados.";
    } else {
      actividades.push(actividadNueva);
      mensajes.textContent = "Actividad agregada a tu agenda.";
    }

    guardarActividades();
    limpiarFormulario();
    actualizarPantalla();
  });

  filtroCategoria.addEventListener("change", mostrarActividades);
  filtroPrioridad.addEventListener("change", mostrarActividades);
  filtroFecha.addEventListener("change", mostrarActividades);

  campoBuscar.addEventListener("input", mostrarActividades);

  // Texto que se buscó desde otra página.
  campoBuscar.value = localStorage.getItem("calendayBusqueda") || "";
  localStorage.removeItem("calendayBusqueda");

  mostrarRangoSemana();
  cargarPrioridades();
  prepararCampoFecha();
  actualizarPantalla();
});
