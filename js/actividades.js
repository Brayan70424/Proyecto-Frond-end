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
  const rangoSemana = document.getElementById("rango-semana");
  const rangoAgenda = document.querySelector("#agenda > time");
  const mensajes = document.getElementById("mensajes-actividad");
  const filtroCategoria = document.getElementById("filtro-categoria");
  const filtroPrioridad = document.getElementById("filtro-prioridad");
  const filtroFecha = document.getElementById("filtro-fecha");

//Cargamos la lista guardada o usamos una lista vacia al entrar por primera vez
let actividades = JSON.parse(localStorage.getItem("CalendayActividades") || "[]");
if(!Array.isArray(actividades)) actividades = [];

//Este bloque de codigo devuelve una fecha como xxxx/dd/mm usando la hora local del navegador
function fechaComoTexto(fecha) {
const anio = fecha.getFullYear();
const mes = String(fecha.getMonth() + 1).padStart(2, "0");
const dia = String(fecha.getDate()).padStart(2, "0");
return `${anio}-${mes}-${dia}`; 
}

  });