document.addEventListener("DOMContentLoaded", function () {
  // Leemos los datos guardados por los diferentes módulos del proyecto.
  const perfil = JSON.parse(localStorage.getItem("calendayPerfil") || "{}");
  const proposito = JSON.parse(localStorage.getItem("calendayProposito") || "{}");
  const actividadesGuardadas = JSON.parse(localStorage.getItem("calendayActividades") || "[]");
  const auditoria = localStorage.getItem("calendayAuditoria");
  const revision = localStorage.getItem("calendayRevision");
  const sesion = JSON.parse(localStorage.getItem("calendaySesion") || "{}");
  const actividades = Array.isArray(actividadesGuardadas) ? actividadesGuardadas : [];

//Busca los elementos que se actualizan en el encabezado y el resumen 
 const nombreUsuario = document.getElementById("usuario-nombre");
  const inicialesUsuario = document.getElementById("usuario-iniciales");
  const saludoNombre = document.getElementById("saludo-nombre");
  const textoProposito = document.querySelector("#texto-proposito p");
  const valorPrioridades = document.getElementById("valor-prioridades");
  const valorPlaneado = document.getElementById("valor-planeado");
  const detallePlaneado = document.getElementById("detalle-planeado");
  const valorRegistrado = document.getElementById("valor-registrado");
  const valorRecorrido = document.getElementById("valor-recorrido");
  const botonCerrarSesion = document.getElementById("cerrar-sesion");

   // Obtiene las fechas del lunes y domingo de la semana actual.
  function obtenerSemanaActual() {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const lunes = new Date(hoy);
    lunes.setDate(hoy.getDate() - ((hoy.getDay() + 6) % 7));

    const domingo = new Date(lunes);
    domingo.setDate(lunes.getDate() + 6);
    return {
      lunes: fechaComoTexto(lunes),
      domingo: fechaComoTexto(domingo),
      fechaLunes: lunes,
      fechaDomingo: domingo
    };
  }

  function fechaComoTexto(fecha) {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");
    return `${anio}-${mes}-${dia}`;
  }

  // Devuelve las iniciales del nombre para el círculo de usuario.
  function obtenerIniciales(nombre) {
    return nombre
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(function (palabra) {
        return palabra.charAt(0).toUpperCase();
      })
      .join("");
  }

  const nombre = perfil.nombre || sesion.nombre || "Mi espacio";
  nombreUsuario.textContent = nombre;
  saludoNombre.textContent = nombre;
  inicialesUsuario.textContent = obtenerIniciales(nombre) || "CD";

  
  if (proposito.proposito) {
    textoProposito.textContent = `“${proposito.proposito}”`;
  }

  
  const prioridades = Array.isArray(proposito.prioridades) ? proposito.prioridades : [];
  const semana = obtenerSemanaActual();
  const rangoSemana = document.getElementById("rango-semana");
  const fechaInicio = new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short" })
    .format(semana.fechaLunes);
  const fechaFin = new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short" })
    .format(semana.fechaDomingo);
  rangoSemana.textContent = `${fechaInicio} - ${fechaFin} ${semana.fechaDomingo.getFullYear()}`;

  const actividadesSemana = actividades.filter(function (actividad) {
    return actividad.fecha >= semana.lunes && actividad.fecha <= semana.domingo;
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

  let pasosCompletados = 0;
  if (perfil.nombre) pasosCompletados += 1;
  if (proposito.proposito && prioridades.length >= 2) pasosCompletados += 1;
  if (actividadesSemana.length > 0) pasosCompletados += 1;
  if (auditoria) pasosCompletados += 1;
  if (revision) pasosCompletados += 1;
  valorRecorrido.textContent = String(pasosCompletados);

  // Cierra la sesión local y devuelve a la pantalla de inicio de sesión.
  botonCerrarSesion.addEventListener("click", function () {
    localStorage.removeItem("calendaySesion");
    window.location.href = "login.html";
  });
  });