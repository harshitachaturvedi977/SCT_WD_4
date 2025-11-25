// ===== TO-DO WEB APP FUNCTIONALITY =====

// Get DOM elements
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const taskContainer = document.getElementById("taskContainer");

// Load saved tasks when page loads
document.addEventListener("DOMContentLoaded", loadTasks);

// Add task button click
addTaskBtn.addEventListener("click", addTask);

// Add new task
function addTask() {
  const taskText = taskInput.value.trim();
  const date = taskDate.value;
  const time = taskTime.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    text: taskText,
    date: date,
    time: time,
    completed: false,
  };

  createTaskElement(task);
  saveTask(task);

  // Clear inputs
  taskInput.value = "";
  taskDate.value = "";
  taskTime.value = "";
}

// Create and display a task item
function createTaskElement(task) {
  const li = document.createElement("li");

  // Main task content
  const content = document.createElement("span");
  content.innerHTML = `
    ${task.completed ? "✅" : "🕓"} ${task.text} 
    ${task.date || task.time ? `<em>— ${task.date} ${task.time}</em>` : ""}
  `;
  if (task.completed) content.style.textDecoration = "line-through";

  // Buttons
  const btnContainer = document.createElement("div");
  btnContainer.style.display = "flex";
  btnContainer.style.gap = "8px";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";
  completeBtn.classList.add("edit");

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete");

  // Append buttons
  btnContainer.appendChild(completeBtn);
  btnContainer.appendChild(editBtn);
  btnContainer.appendChild(deleteBtn);
  li.appendChild(content);
  li.appendChild(btnContainer);

  // Add to container
  taskContainer.appendChild(li);

  // Button actions
  completeBtn.addEventListener("click", () => toggleComplete(task, li, content));
  editBtn.addEventListener("click", () => editTask(task, li));
  deleteBtn.addEventListener("click", () => deleteTask(task, li));
}

// Toggle complete
function toggleComplete(task, li, content) {
  task.completed = !task.completed;
  content.style.textDecoration = task.completed ? "line-through" : "none";
  content.innerHTML = `
    ${task.completed ? "✅" : "🕓"} ${task.text} 
    ${task.date || task.time ? `<em>— ${task.date} ${task.time}</em>` : ""}
  `;
  updateStorage();
}

// Edit task
function editTask(task, li) {
  const newText = prompt("Edit your task:", task.text);
  if (newText !== null && newText.trim() !== "") {
    task.text = newText.trim();
    li.querySelector("span").innerHTML = `
      ${task.completed ? "✅" : "🕓"} ${task.text} 
      ${task.date || task.time ? `<em>— ${task.date} ${task.time}</em>` : ""}
    `;
    updateStorage();
  }
}

// Delete task
function deleteTask(task, li) {
  li.remove();
  removeTask(task);
}

// Local Storage Handling
function saveTask(task) {
  const tasks = getTasks();
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function updateStorage() {
  const allTasks = [];
  document.querySelectorAll("#taskContainer li").forEach((li) => {
    const text = li.querySelector("span").textContent.trim();
    const completed = li.querySelector("span").style.textDecoration === "line-through";
    allTasks.push({ text, completed });
  });
  localStorage.setItem("tasks", JSON.stringify(allTasks));
}

function removeTask(task) {
  const tasks = getTasks();
  const updatedTasks = tasks.filter((t) => t.text !== task.text);
  localStorage.setItem("tasks", JSON.stringify(updatedTasks));
}

// Load tasks on startup
function loadTasks() {
  const tasks = getTasks();
  tasks.forEach((task) => createTaskElement(task));
}
