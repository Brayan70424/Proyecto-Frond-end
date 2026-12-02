document.addEventListener("DOMContentLoaded", function () {
  const contenedor = document.getElementById("barras-prioridades");
  const textoVacio = document.getElementById("vacio-revision");
  const campoReflexion = document.getElementById("texto-reflexion");
  const botonGuardar = document.getElementById("guardar-revision");
  const mensajes = document.getElementById("mensajes-revision");

  const actividades = JSON.parse(localStorage.getItem("calendayActividades") || "[]");
  const proposito = JSON.parse(localStorage.getItem("calendayProposito") || "{}");
  const prioridades = proposito.prioridades || [];

  const semana = obtenerSemanaActual();
  const fechaLunes = fechaComoTexto(semana.lunes);
  const fechaDomingo = fechaComoTexto(semana.domingo);

  const actividadesSemana = actividades.filter(function (actividad) {
    return actividad.fecha >= fechaLunes && actividad.fecha <= fechaDomingo;
  });

  // Crea una barra con su texto. El ancho depende de los minutos.
  function crearBarra(nombre, minutos, maximo, clase) {
    const fila = document.createElement("div");
    const texto = document.createElement("small");
    const barra = document.createElement("div");

    texto.textContent = `${nombre}: ${minutos} min`;
    barra.className = `barra ${clase}`;
    barra.style.width = `${(minutos / maximo) * 100}%`;

    fila.append(texto, barra);
    return fila;
  }

  // Suma los minutos planeados y registrados de cada prioridad.
  const resultados = prioridades.map(function (prioridad) {
    let planeados = 0;
    let registrados = 0;

    actividadesSemana.forEach(function (actividad) {
      if (actividad.prioridad === prioridad) {
        planeados += actividad.minutosPlaneados;
        registrados += actividad.minutosRegistrados;
      }
    });

    return { nombre: prioridad, planeados: planeados, registrados: registrados };
  });

  // El valor más grande ocupa el 100 % del ancho.
  let maximo = 1;
  resultados.forEach(function (resultado) {
    maximo = Math.max(maximo, resultado.planeados, resultado.registrados);
  });

  if (prioridades.length > 0 && actividadesSemana.length > 0) {
    textoVacio.hidden = true;

    resultados.forEach(function (resultado) {
      const bloque = document.createElement("article");
      const titulo = document.createElement("h3");
      titulo.textContent = resultado.nombre;

      bloque.append(
        titulo,
        crearBarra("Planeado", resultado.planeados, maximo, "planeado"),
        crearBarra("Registrado", resultado.registrados, maximo, "registrado")
      );

      // Aviso cuando se registró menos de la mitad de lo planeado.
      if (resultado.planeados > 0 && resultado.registrados < resultado.planeados / 2) {
        const aviso = document.createElement("p");
        aviso.className = "aviso";
        aviso.textContent = "Registraste menos del 50 % de lo planeado.";
        bloque.appendChild(aviso);
      }

      contenedor.appendChild(bloque);
    });
  }

  // Mostramos la reflexión solo si es de esta semana.
  const revisionGuardada = JSON.parse(localStorage.getItem("calendayRevision") || "{}");
  if (revisionGuardada.semana === fechaLunes) {
    campoReflexion.value = revisionGuardada.reflexion;
  }

  botonGuardar.addEventListener("click", function () {
    const reflexion = campoReflexion.value.trim();

    if (reflexion === "") {
      mensajes.textContent = "Escribe tu reflexión antes de guardar.";
      return;
    }

    localStorage.setItem("calendayRevision", JSON.stringify({
      semana: fechaLunes,
      reflexion: reflexion
    }));
    mensajes.textContent = "Revisión guardada.";
  });
});
