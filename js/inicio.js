
document.addEventListener("DOMContentLoaded", function () {

  // Leemos los datos guardados por los diferentes módulos del proyecto.
  const perfil = JSON.parse(localStorage.getItem("calendayPerfil") || "{}");
  const proposito = JSON.parse(localStorage.getItem("calendayProposito") || "{}");
  const actividadesGuardadas = JSON.parse(localStorage.getItem("calendayActividades") || "[]");
  const auditoria = JSON.parse(localStorage.getItem("calendayAuditoria") || "{}");
  const revision = JSON.parse(localStorage.getItem("calendayRevision") || "{}");
  const sesion = JSON.parse(localStorage.getItem("calendaySesion") || "{}");

  const actividades = Array.isArray(actividadesGuardadas)
    ? actividadesGuardadas
    : [];

  // Elementos del resumen que se actualizan.
  const saludoNombre = document.getElementById("saludo-nombre");
  const textoProposito = document.querySelector("#texto-proposito p");
  const valorPrioridades = document.getElementById("valor-prioridades");
  const valorPlaneado = document.getElementById("valor-planeado");
  const detallePlaneado = document.getElementById("detalle-planeado");
  const valorRegistrado = document.getElementById("valor-registrado");
  const valorRecorrido = document.getElementById("valor-recorrido");

  saludoNombre.textContent = perfil.nombre || sesion.nombre || "Mi espacio";

  if (proposito.proposito) {
    textoProposito.textContent = `“${proposito.proposito}”`;
  }

  const prioridades = Array.isArray(proposito.prioridades)
    ? proposito.prioridades
    : [];

  const semana = obtenerSemanaActual();
  const fechaLunes = fechaComoTexto(semana.lunes);
  const fechaDomingo = fechaComoTexto(semana.domingo);

  const actividadesSemana = actividades.filter(function (actividad) {
    return actividad.fecha >= fechaLunes && actividad.fecha <= fechaDomingo;
  });

  const minutosPlaneados = actividadesSemana.reduce(function (total, actividad) {
    return total + Number(actividad.minutosPlaneados || 0);
  }, 0);

  const minutosRegistrados = actividadesSemana.reduce(function (total, actividad) {
    return total + Number(actividad.minutosRegistrados || 0);
  }, 0);

  valorPrioridades.textContent = String(prioridades.length).padStart(2, "0");
  valorPlaneado.textContent = (minutosPlaneados / 60).toFixed(1);
  detallePlaneado.textContent = `${actividadesSemana.length} actividades con intención`;
  valorRegistrado.textContent = (minutosRegistrados / 60).toFixed(1);

  // Calculamos los pasos completados durante la semana actual.
  let pasosCompletados = 0;
  if (perfil.nombre) pasosCompletados += 1;
  if (proposito.proposito && prioridades.length >= 2) {
    pasosCompletados += 1;
  }
  if (actividadesSemana.length > 0) {
    pasosCompletados += 1;
  }
  if (auditoria.semana === fechaLunes) {
    pasosCompletados += 1;
  }
  if (revision.semana === fechaLunes) {
    pasosCompletados += 1;
  }
  valorRecorrido.textContent = String(pasosCompletados);
});