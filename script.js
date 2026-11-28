const formulario = document.getElementById("formulario"); //seleciona el formulario por su ID
const entrada = document.getElementById("entrada"); ////seleciona el formulario por su ID
const lista = document.getElementById("lista"); //Selecciona la lista donde se mostraran los elementos agregados

let tareas = []; //Arreglo para almacenar las tareas

const iconoBasura = `
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
     stroke-linecap="round" stroke-linejoin="round">
  <polyline points="3 6 5 6 21 6"/>
  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
  <path d="M10 11v6M14 11v6"/>
  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
</svg>`;

function mostrarTareas() { //
  lista.innerHTML = ""; //La propiedad innerHTML de la interfaz Element obtiene o establece el marcado HTML o XML contenido dentro del elemento, omitiendo cualquier shadow root en ambos casos.

  if (tareas.length === 0) { //Obtiene o establece la longitud del arreglo. Este es un número que es uno mayor que el índice más alto en el arreglo.
    lista.innerHTML = '<li class="vacio">No hay tareas todavía</li>';
    return;
  }

  tareas.forEach((tarea) => { //Un objeto al que la palabra clave this puede referirse dentro de la función callbackfn. Si se omite thisArg, se usa undefined como valor de this.
    const li = document.createElement("li"); //En un documento HTML, el método document.createElement() crea el elemento HTML especificado por nombreEtiqueta, o un HTMLUnknownElement si nombreEtiqueta no es reconocido.
    li.className = "tarea" + (tarea.completada ? " completada" : "");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = tarea.completada;
    check.addEventListener("change", () => {
      tarea.completada = check.checked;
      mostrarTareas();
    });

    const texto = document.createElement("span"); //window.document devuelve una referencia al documento contenido en la ventana.
    texto.className = "texto";
    texto.textContent = tarea.texto; // textContent evita inyección de HTML

    const btn = document.createElement("button");
    btn.className = "btn-eliminar";
    btn.setAttribute("aria-label", "Eliminar tarea");
    btn.innerHTML = iconoBasura;
    btn.addEventListener("click", () => {
      tareas = tareas.filter((t) => t.id !== tarea.id);
      mostrarTareas();
    });

    li.append(check, texto, btn);
    lista.appendChild(li);
  });
}

formulario.addEventListener("submit", (e) => { //El método addEventListener() de la interfaz EventTarget configura una función que se llamará cada vez que se entregue el evento especificado al objetivo.
  e.preventDefault();
  const texto = entrada.value.trim();
  if (texto === "") return;

  tareas.push({ id: Date.now(), texto, completada: false });
  entrada.value = "";
  entrada.focus();
  mostrarTareas();
});

mostrarTareas();
