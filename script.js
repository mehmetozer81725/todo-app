//? CATCHİNG ELEMENTS

const input = document.getElementById("input-value");
const addBtn = document.getElementById("add-btn");
const menu = document.getElementById("menu");
const completed = document.getElementById("completed");
const all = document.getElementById("all");
const active = document.getElementById("active");
const filterButtons = document.querySelectorAll(".filter-buttons button");
const counter = document.getElementById("counter");
const searchInput = document.getElementById("search-input");

//! LOCAL STORAGE

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//! VARIABLES

let currentFilter = "all";

let searchText = "";

//! ADD TASK PART

function addTask() {
  let value = input.value.trim();
  if (!value) return;

  const task = {
    id: Date.now(),
    text: value,
    done: false,
  };

  tasks.push(task);
  saveTasks();
  renderTask();
  updateCounter();

  input.value = "";
}

function updateCounter() {
  const activeCount = tasks.filter((t) => !t.done).length;
  counter.textContent = `Active Tasks : ${activeCount} Tasks Left`;
}

//! RENDER UI

function renderTask() {
  menu.innerHTML = "";

  let filteredTasks = tasks;

  if (currentFilter === "active") {
    filteredTasks = tasks.filter((t) => !t.done);
  } else if (currentFilter === "completed") {
    filteredTasks = tasks.filter((t) => t.done);
  }

  if (searchText) {
    filteredTasks = filteredTasks.filter((t) => {
      return t.text.toLowerCase().includes(searchText.toLowerCase());
    });
  }

  if (filteredTasks.length === 0) {
    menu.innerHTML = `<p class="empty">No tasks found. Add your tasks please. 🚀</p>`;
    return;
  }

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.done) {
      span.classList.add("done");
    }

    span.addEventListener("click", (e) => {
      e.stopPropagation();
      task.done = !task.done;
      saveTasks();
      renderTask();
      updateCounter();
    });

    const dltBtn = document.createElement("button");
    dltBtn.textContent = "X";

    dltBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      li.style.opacity = "0";
      li.style.transform = "translateX(20px)";

      setTimeout(() => {
        tasks = tasks.filter((t) => t.id !== task.id);
        saveTasks();
        renderTask();
        updateCounter();
      }, 100);
    });

    li.appendChild(span);
    li.appendChild(dltBtn);
    menu.appendChild(li);
  });
}

//! ACTIVE BUTTON FUNCTION

function setActiveButton(activeBtn) {
  filterButtons.forEach((btn) => btn.classList.remove("active"));
  activeBtn.classList.add("active");
}

//! ALL CLİCK EVENTS FOR BUTTONS AND KEYDOWN

addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

all.addEventListener("click", () => {
  currentFilter = "all";
  setActiveButton(all);
  renderTask();
});

active.addEventListener("click", () => {
  currentFilter = "active";
  setActiveButton(active);
  renderTask();
});

completed.addEventListener("click", () => {
  currentFilter = "completed";
  setActiveButton(completed);
  renderTask();
});

searchInput.addEventListener("input", (e) => {
  searchText = e.target.value;
  renderTask();
});

//! CALLING RENDER TASK FOR UI

renderTask();
updateCounter();
