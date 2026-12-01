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

 campoProposito.value = datosGuardados.proposito || "";

  // Guarda el propósito y las prioridades en un único registro del navegador.
  function guardarDatos() {
    const datos = {
      proposito: campoProposito.value.trim(),
      prioridades: prioridades
    };

    localStorage.setItem("calendayProposito", JSON.stringify(datos));
  }
    //Este bloque de codigo acyualiza el contador y vuelve a dibujar la lista con sus botones
    function mostrarPrioridades() {
    contadorPrioridades.textContent = `${prioridades.length} de 4`;
    listaPrioridades.replaceChildren();

    prioridades.forEach(function (prioridad, indice) {
      const elemento = document.createElement("li");
      const texto = document.createElement("span");
      const botonEditar = document.createElement("button");
      const botonEliminar = document.createElement("button");

      // Usamos textContent para mostrar el texto escrito sin interpretarlo como HTML.
      texto.textContent = prioridad;

      botonEditar.type = "button";
      botonEditar.textContent = "Editar";
      botonEditar.setAttribute("aria-label", `Editar prioridad ${indice + 1}`);
      botonEditar.addEventListener("click", function () {
        editarPrioridad(indice);
      });