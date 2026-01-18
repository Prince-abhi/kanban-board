let draggedTask = null;

/* ---------- THEME ---------- */
const themeIcon = document.getElementById("themeIcon");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  themeIcon.textContent = "☀️";
}

themeIcon.onclick = () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
};

/* ---------- TASKS ---------- */
window.onload = loadTasks;

function addTask(columnId) {
  const text = prompt("Enter task:");
  if (!text) return;

  document.getElementById(columnId).appendChild(createTask(text));
  saveTasks();
}

function createTask(text) {
  const task = document.createElement("div");
  task.className = "task";
  task.draggable = true;

  const span = document.createElement("span");
  span.textContent = text;

  const del = document.createElement("button");
  del.textContent = "×";
  del.className = "delete-btn";
  del.onclick = () => {
    task.remove();
    saveTasks();
  };

  task.append(span, del);
  task.addEventListener("dragstart", () => draggedTask = task);

  return task;
}

/* ---------- DRAG & DROP ---------- */
document.querySelectorAll(".task-list").forEach(list => {
  list.addEventListener("dragover", e => e.preventDefault());
  list.addEventListener("drop", () => {
    if (draggedTask) {
      list.appendChild(draggedTask);
      saveTasks();
      draggedTask = null;
    }
  });
});

/* ---------- STORAGE ---------- */
function saveTasks() {
  const data = {
    todo: getTasks("todo"),
    inprogress: getTasks("inprogress"),
    done: getTasks("done")
  };
  localStorage.setItem("kanbanData", JSON.stringify(data));
}

function getTasks(id) {
  return [...document.getElementById(id).children]
    .map(t => t.querySelector("span").textContent);
}

function loadTasks() {
  const data = JSON.parse(localStorage.getItem("kanbanData"));
  if (!data) return;

  Object.keys(data).forEach(id => {
    data[id].forEach(text => {
      document.getElementById(id).appendChild(createTask(text));
    });
  });
}