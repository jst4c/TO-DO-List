const EntradaTarea = document.getElementById("nuevaTarea");
const addBtn = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");
const deleteTask = document.getElementById("btnEliminar");
const currentmsg = document.getElementById("currentMsg");

const arrayTareas = [];

function agregarTareas() {
  let valor = EntradaTarea.value;
  if (valor === "") {
    currentmsg.innerHTML = "no se puede agregar texto Vacio";
    return;
  }

  if (arrayTareas.includes(valor)) {
    currentmsg.innerHTML = "esta tarea ya existe bro";
    return;
  }

  const li = document.createElement("li");
  li.textContent = valor + " ";
  const createBtn = document.createElement("button");
  createBtn.onclick = () => {
    li.remove();
  };
  createBtn.textContent = "eliminar";
  createBtn.classList.add("btnEliminar");
  li.append(createBtn);
  listaTareas.appendChild(li);

  arrayTareas.push(valor);
  EntradaTarea.value = "";
}

addBtn.onclick = () => {
  agregarTareas();
};
