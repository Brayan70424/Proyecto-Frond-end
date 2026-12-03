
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

  mostrarMinutos();

});
