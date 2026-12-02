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

  // Revisa si ya existe una prioridad con el mismo texto.
  function estaRepetida(texto, indiceActual) {
    return prioridades.some(function (prioridad, indice) {
      return indice !== indiceActual && prioridad.toLowerCase() === texto.toLowerCase();
    });
  }

  // Cambia el nombre de la prioridad en las actividades que la usaban.
  function actualizarActividades(anterior, nueva) {
    const actividades = JSON.parse(localStorage.getItem("calendayActividades") || "[]");
    actividades.forEach(function (actividad) {
      if (actividad.prioridad === anterior) actividad.prioridad = nueva;
    });
    localStorage.setItem("calendayActividades", JSON.stringify(actividades));
  }

  // Guarda el propósito y las prioridades en un único registro del navegador.
  function guardarDatos() {
    const datos = {
      proposito: campoProposito.value.trim(),
      prioridades: prioridades
    };

    localStorage.setItem("calendayProposito", JSON.stringify(datos));
  }
    // Actualiza el contador y vuelve a dibujar la lista con sus botones.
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

      botonEliminar.type = "button";
      botonEliminar.textContent = "Eliminar";
      botonEliminar.setAttribute("aria-label", `Eliminar prioridad ${indice + 1}`);
       botonEliminar.addEventListener("click", function () {
        eliminarPrioridad(indice);
       });
     
       elemento.append(texto, botonEditar, botonEliminar);
       listaPrioridades.appendChild(elemento);
    });
}
    //Cambia el texto de una prioridad existente y guarda la lista actualizada
    function editarPrioridad(indice){
     const nuevoTexto = window.prompt("Escribe un nuevo texto de la prioridad: ", prioridades[indice]);

    //Si se cancela, dejamos la prioridad como estaba
    if(nuevoTexto === null)return;

    const textoLimpio = nuevoTexto.trim();
    if(textoLimpio === ""){
        mensajes.textContent = "¡La prioridad no puede quedar vacia!";
        return;
    }

    if (estaRepetida(textoLimpio, indice)) {
      mensajes.textContent = "Ya tienes una prioridad con ese nombre.";
      return;
    }

    actualizarActividades(prioridades[indice], textoLimpio);
    prioridades[indice] = textoLimpio;
    guardarDatos();
    mensajes.textContent = "Prioridad actualizada.";
    mostrarPrioridades();
    }
//Quitar la prioridad seleccionada y actualizar el almacenamiento local
function eliminarPrioridad(indice){
 if (!window.confirm("¿Eliminar esta prioridad?")) return;

 actualizarActividades(prioridades[indice], "Sin prioridad");
 prioridades.splice(indice,1);
 guardarDatos();
 mensajes.textContent = prioridades.length < 2
   ? "Prioridad eliminada. Recuerda tener al menos dos."
   : "Prioridad eliminada.";
 mostrarPrioridades();
}

 // Agrega prioridades válidas y evita que la lista supere el máximo de cuatro.
  formularioPrioridad.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mensajes.textContent = "";

    const nuevaPrioridad = campoNuevaPrioridad.value.trim();
    if (nuevaPrioridad === "") {
      mensajes.textContent = "Escribe una prioridad antes de agregarla.";
      return;
    }

    if (prioridades.length >= 4) {
      mensajes.textContent = "Ya tienes cuatro prioridades. Elimina una antes de agregar otra.";
      return;
    }

    if (estaRepetida(nuevaPrioridad, -1)) {
      mensajes.textContent = "Ya tienes una prioridad con ese nombre.";
      return;
    }

    prioridades.push(nuevaPrioridad);
    campoNuevaPrioridad.value = "";
    mensajes.textContent = "Prioridad agregada.";
    guardarDatos();
    mostrarPrioridades();
  });

  //Guarda el proposito semanal y exige que hay entre dos a cuatro prioridades
  botonGuardar.addEventListener("click", function () {
    mensajes.textContent = "";

    if (prioridades.length < 2) {
      mensajes.textContent = "Agrega al menos dos prioridades antes de guardar el propósito.";
      return;
    }

    guardarDatos();
    mensajes.textContent = "Propósito y prioridades guardados correctamente.";
  });

  // Mostramos cualquier información guardada al abrir la página.
  mostrarPrioridades();
});