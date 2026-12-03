
document.addEventListener("DOMContentLoaded", function () {

  const semana = obtenerSemanaActual();
  const fechaLunes = fechaComoTexto(semana.lunes);
  const fechaDomingo = fechaComoTexto(semana.domingo);

  const actividadesGuardadas = JSON.parse(
    localStorage.getItem("calendayActividades") || "[]"
  );

  const actividades = Array.isArray(actividadesGuardadas)
    ? actividadesGuardadas
    : [];

  const categorias = [
    { nombre: "crecimiento", codigo: "A" },
    { nombre: "trabajo", codigo: "B" },
    { nombre: "bienestar", codigo: "C" }
  ];

  const formulario = document.getElementById("form-auditoria");
  const mensajes = document.getElementById("mensajes-auditoria");

  function mostrarMinutos() {

    categorias.forEach(function (categoria) {

      let planeados = 0;
      let registrados = 0;

      actividades.forEach(function (actividad) {

        if (
          actividad.categoria === categoria.codigo &&
          actividad.fecha >= fechaLunes &&
          actividad.fecha <= fechaDomingo
        ) {
          planeados += Number(actividad.minutosPlaneados || 0);
          registrados += Number(actividad.minutosRegistrados || 0);
        }

      });

      document.getElementById(
        categoria.nombre + "-planeados"
      ).textContent = String(planeados);

      document.getElementById(
        categoria.nombre + "-registrados"
      ).textContent = String(registrados);

    });

  }

  function actualizarMeta(nombre) {

    const decision = formulario.querySelector(
      'input[name="decision-' + nombre + '"]:checked'
    );

    const bloqueMeta = document.getElementById("meta-" + nombre);
    const campoMeta = document.getElementById("meta-" + nombre + "-min");

    const mostrar = decision && decision.value === "reducir";

    bloqueMeta.hidden = !mostrar;
    campoMeta.required = Boolean(mostrar);

    if (!mostrar) {
      campoMeta.value = "";
    }

  }

  categorias.forEach(function (categoria) {

    const radios = formulario.querySelectorAll(
      'input[name="decision-' + categoria.nombre + '"]'
    );

    radios.forEach(function (radio) {

      radio.addEventListener("change", function () {
        actualizarMeta(categoria.nombre);
      });

    });

    actualizarMeta(categoria.nombre);

  });

  const auditoriaGuardada = JSON.parse(
    localStorage.getItem("calendayAuditoria") || "{}"
  );

  if (auditoriaGuardada.semana === fechaLunes) {

    categorias.forEach(function (categoria) {

      const datos = auditoriaGuardada[categoria.nombre];

      if (!datos) return;

      const radios = formulario.querySelectorAll(
        'input[name="decision-' + categoria.nombre + '"]'
      );

      radios.forEach(function (radio) {
        radio.checked = radio.value === datos.decision;
      });

      const campoMeta = document.getElementById(
        "meta-" + categoria.nombre + "-min"
      );

      campoMeta.value = datos.meta || "";

      actualizarMeta(categoria.nombre);

    });

  }

  formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();
    mensajes.textContent = "";

    const datosAuditoria = {
      semana: fechaLunes
    };

    let valido = true;

    categorias.forEach(function (categoria) {

      const decisionSeleccionada = formulario.querySelector(
        'input[name="decision-' + categoria.nombre + '"]:checked'
      );

      if (!decisionSeleccionada) {

        mensajes.textContent =
          "Selecciona una decisión para cada categoría.";

        valido = false;
        return;

      }

      const decision = decisionSeleccionada.value;

      const campoMeta = document.getElementById(
        "meta-" + categoria.nombre + "-min"
      );

      let meta = 0;

      if (decision === "reducir") {

        meta = Number(campoMeta.value);

        if (
          campoMeta.value.trim() === "" ||
          !Number.isFinite(meta) ||
          meta <= 0
        ) {

          mensajes.textContent =
            "Escribe una meta mayor que 0 para " + categoria.nombre + ".";

          campoMeta.focus();
          valido = false;
          return;

        }

      }

      datosAuditoria[categoria.nombre] = {
        decision: decision,
        meta: meta
      };

    });

    if (!valido) return;

    localStorage.setItem(
      "calendayAuditoria",
      JSON.stringify(datosAuditoria)
    );

    mensajes.textContent = "Auditoría guardada correctamente.";

  });

  mostrarMinutos();

});