// Funciones que comparten las páginas internas de CalenDay.

// Si no hay una sesión iniciada, se vuelve al login.
if (!localStorage.getItem("calendaySesion")) {
  window.location.href = "login.html";
}

// Convierte una fecha al formato AAAA-MM-DD.
function fechaComoTexto(fecha) {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia}`;
}

// Devuelve el lunes y el domingo de la semana actual.
function obtenerSemanaActual() {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const lunes = new Date(hoy);
  lunes.setDate(hoy.getDate() - ((hoy.getDay() + 6) % 7));
  const domingo = new Date(lunes);
  domingo.setDate(lunes.getDate() + 6);
  return { lunes: lunes, domingo: domingo };
}

// Escribe el nombre y las iniciales del usuario en el encabezado.
function mostrarUsuario() {
  const perfil = JSON.parse(localStorage.getItem("calendayPerfil") || "{}");
  const sesion = JSON.parse(localStorage.getItem("calendaySesion") || "{}");
  const nombre = perfil.nombre || sesion.nombre || "Mi espacio";
  const palabras = nombre.trim().split(" ");
  let iniciales = palabras[0].charAt(0);
  if (palabras.length > 1) iniciales += palabras[1].charAt(0);

  document.getElementById("usuario-nombre").textContent = nombre;
  document.getElementById("usuario-iniciales").textContent = iniciales.toUpperCase();
}

// Escribe en el encabezado las fechas de la semana actual.
function mostrarSemana() {
  const semana = obtenerSemanaActual();
  const opciones = { day: "numeric", month: "short" };
  const inicio = semana.lunes.toLocaleDateString("es-CO", opciones);
  const fin = semana.domingo.toLocaleDateString("es-CO", opciones);
  document.getElementById("rango-semana").textContent =
    `${inicio} - ${fin} ${semana.domingo.getFullYear()}`;
}

// Muestra un aviso si una actividad de hoy empieza en los próximos 15 minutos.
function revisarRecordatorio() {
  const actividades = JSON.parse(localStorage.getItem("calendayActividades") || "[]");
  const ahora = new Date();
  const minutosAhora = ahora.getHours() * 60 + ahora.getMinutes();
  let texto = "";

  actividades.forEach(function (actividad) {
    const partes = actividad.horaInicio.split(":");
    const faltan = Number(partes[0]) * 60 + Number(partes[1]) - minutosAhora;

    if (actividad.fecha === fechaComoTexto(ahora) && faltan > 0 && faltan <= 15) {
      texto = `Recordatorio: "${actividad.nombre}" empieza en ${faltan} min.`;
    }
  });

  const aviso = document.getElementById("recordatorio");
  aviso.textContent = texto;
  aviso.hidden = texto === "";
}

// Crea el espacio del aviso y lo revisa cada 30 segundos.
function iniciarRecordatorio() {
  const aviso = document.createElement("p");
  aviso.id = "recordatorio";
  aviso.setAttribute("role", "status");
  document.body.appendChild(aviso);
  revisarRecordatorio();
  setInterval(revisarRecordatorio, 30000);
}

document.addEventListener("DOMContentLoaded", function () {
  iniciarRecordatorio();
  mostrarUsuario();
  mostrarSemana();

  document.getElementById("cerrar-sesion").addEventListener("click", function () {
    localStorage.removeItem("calendaySesion");
    window.location.href = "login.html";
  });

  // El buscador lleva a Actividades. En esa página la lista se filtra mientras se escribe.
  const campoBuscar = document.getElementById("buscar");
  document.getElementById("busqueda").addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (!document.getElementById("lista-actividades")) {
      localStorage.setItem("calendayBusqueda", campoBuscar.value.trim());
      window.location.href = "actividades.html";
    }
  });
});
