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

  mostrarMinutos();

});