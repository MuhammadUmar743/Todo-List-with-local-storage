const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let editId = null; // ye store karega kis todo ko edit karna hai

// Show todos on page load
renderTodos();

addBtn.addEventListener("click", () => {
  if (editId) {
    updateTodo();
  } else {
    addTodo();
  }
});

// Create (Add)
function addTodo() {
  const task = todoInput.value.trim();
  if (task === "") {
    alert("Please enter a task");
    return;
  }

  const newTodo = {
    id: Date.now(),
    text: task
  };

  todos.push(newTodo);
  saveTodos();
  renderTodos();

  todoInput.value = "";
}

// Read & Render
function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = todo.text;

    // Action buttons
    const actions = document.createElement("div");
    actions.classList.add("actions");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");
    editBtn.onclick = () => startEdit(todo.id);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => deleteTodo(todo.id);

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    todoList.appendChild(li);
  });
}

// Start Editing
function startEdit(id) {
  const todo = todos.find((t) => t.id === id);
  todoInput.value = todo.text; // input me text show karo
  editId = id; // kis id ko edit kar rahe hain save karo
  addBtn.textContent = "Update Task"; // button ka text change
}

// Update
function updateTodo() {
  const newText = todoInput.value.trim();
  if (newText === "") {
    alert("Please enter a task");
    return;
  }

  todos = todos.map((todo) =>
    todo.id === editId ? { ...todo, text: newText } : todo
  );

  saveTodos();
  renderTodos();

  // Reset state
  todoInput.value = "";
  editId = null;
  addBtn.textContent = "Add Task";
}

// Delete
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

// Save to Local Storage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

