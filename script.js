const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");
const emptyMessage = document.getElementById("emptyMessage");

let todos = [];

try {
    todos = JSON.parse(localStorage.getItem("todos")) || [];
} catch (error) {
    todos = [];
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {

    todoList.innerHTML = "";

    todos.forEach(function(todo) {

        const li = document.createElement("li");
        li.className = "task-item";

        if (todo.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = todo.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent = todo.completed ? "Undo" : "Done";
        completeBtn.dataset.id = todo.id;
        completeBtn.dataset.action = "complete";

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";
        editBtn.dataset.id = todo.id;
        editBtn.dataset.action = "edit";

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.id = todo.id;
        deleteBtn.dataset.action = "delete";

        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);

        todoList.appendChild(li);
    });

    const completed = todos.filter(function(todo) {
        return todo.completed;
    }).length;

    totalTasks.textContent = todos.length;
    completedTasks.textContent = completed;
    remainingTasks.textContent = todos.length - completed;

    emptyMessage.style.display =
        todos.length === 0 ? "block" : "none";
}

function addTodo() {

    const text = todoInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);

    saveTodos();
    renderTodos();

    todoInput.value = "";
    todoInput.focus();
}

addBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTodo();
    }

});

todoList.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const todo = todos.find(function(item) {
        return item.id === id;
    });

    if (!todo) return;

    if (action === "complete") {

        todo.completed = !todo.completed;

    }

    else if (action === "edit") {

        const updatedText = prompt(
            "Edit your task:",
            todo.text
        );

        if (updatedText !== null && updatedText.trim() !== "") {
            todo.text = updatedText.trim();
        }

    }

    else if (action === "delete") {

        const confirmDelete = confirm(
            "Do you want to delete this task?"
        );

        if (confirmDelete) {

            todos = todos.filter(function(item) {
                return item.id !== id;
            });

        }

    }

    saveTodos();
    renderTodos();

});

renderTodos();
