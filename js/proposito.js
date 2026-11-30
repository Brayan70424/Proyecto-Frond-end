document.addEventListener("DOMContentLoaded", function () {
  // Buscamos los elementos de esta página usando sus identificadores HTML.
  const campoProposito = document.getElementById("proposito-semanal");
  const formularioPrioridad = document.getElementById("form-prioridad");
  const campoNuevaPrioridad = document.getElementById("nueva-prioridad");
  const listaPrioridades = document.getElementById("lista-prioridades");
  const contadorPrioridades = document.getElementById("contador-prioridades");
  const mensajes = document.getElementById("mensajes-prioridades");
  const botonGuardar = document.getElementById("guardar-proposito");

  // Leemos la información guardada; si no existe todavía, comenzamos vacíos.
  const datosGuardados = JSON.parse(localStorage.getItem("calendayProposito") || "{}");
  let prioridades = Array.isArray(datosGuardados.prioridades)
    ? datosGuardados.prioridades
    : [];
  });