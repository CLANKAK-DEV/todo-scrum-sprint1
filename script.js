const STORAGE_KEY = "tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const error = document.getElementById("error");
const list = document.getElementById("task-list");
const empty = document.getElementById("empty");

// Chargement des tâches sauvegardées (persistance après rechargement)
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// US-02 : afficher la liste
function render() {
  list.innerHTML = "";
  empty.hidden = tasks.length > 0;

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " done" : "");

    // US-03 : cocher / décocher
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const title = document.createElement("span");
    title.textContent = task.title; // textContent évite l'injection HTML

    // US-04 : supprimer
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Supprimer";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    li.append(checkbox, title, deleteBtn);
    list.appendChild(li);
  });
}

// US-01 : ajouter une tâche
function addTask(title) {
  tasks.push({ id: Date.now(), title, done: false });
  save();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  task.done = !task.done;
  save();
  render();
}

function deleteTask(id) {
  if (!confirm("Supprimer cette tâche ?")) return;
  tasks = tasks.filter((t) => t.id !== id);
  save();
  render();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();

  if (title === "") {
    error.hidden = false; // titre vide refusé
    return;
  }

  error.hidden = true;
  addTask(title);
  input.value = "";
  input.focus();
});

render();
