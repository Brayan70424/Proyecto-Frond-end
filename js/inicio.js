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
  });