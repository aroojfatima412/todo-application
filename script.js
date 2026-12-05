const landingPage = document.getElementById("landingPage");
const dashboard = document.getElementById("dashboard");

const startBtn = document.getElementById("startBtn");
const backHome = document.getElementById("backHome");

const todoInput = document.getElementById("todoInput");
const deadlineInput = document.getElementById("deadlineInput");
const addBtn = document.getElementById("addBtn");

const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

const pendingEmpty = document.getElementById("pendingEmpty");
const completedEmpty = document.getElementById("completedEmpty");



startBtn.addEventListener("click", function() {
    landingPage.style.display = "none";
    dashboard.style.display = "flex";
    window.scrollTo(0, 0);
});

backHome.addEventListener("click", function() {
    dashboard.style.display = "none";
    landingPage.style.display = "flex";
    window.scrollTo(0, 0);
});



let todos = [];

try {
    todos = JSON.parse(localStorage.getItem("todos")) || [];
} catch(error) {
    todos = [];
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}



function formatDate(date) {

    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-PK", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}



function renderTodos() {

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    todos.forEach(function(todo) {

        const li = document.createElement("li");

        li.className = "task-item";

        if (todo.completed) {
            li.classList.add("completed");
        }


        const span = document.createElement("span");

        span.className = "task-text";
        span.textContent = todo.text;



        const dateInfo = document.createElement("div");

        dateInfo.className = "task-date";

        const added = document.createElement("div");

        added.textContent = "Added: " + formatDate(todo.createdAt);

        const deadline = document.createElement("div");

        deadline.textContent = "Deadline: " + formatDate(todo.deadline);

        dateInfo.appendChild(added);
        dateInfo.appendChild(deadline);



        if (todo.completed && todo.completedAt) {

            const completedTime = document.createElement("div");

            completedTime.textContent =
                "Completed: " + formatDate(todo.completedAt);

            dateInfo.appendChild(completedTime);
        }



        const actions = document.createElement("div");

        actions.className = "task-actions";



        const completeBtn = document.createElement("button");

        completeBtn.className = "complete-btn";

        completeBtn.innerHTML = todo.completed
            ? '<i class="fa-solid fa-rotate-left"></i>'
            : '<i class="fa-solid fa-check"></i>';

        completeBtn.title = todo.completed ? "Undo" : "Complete";

        completeBtn.dataset.id = todo.id;
        completeBtn.dataset.action = "complete";



        const editBtn = document.createElement("button");

        editBtn.className = "edit-btn";

        editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';

        editBtn.title = "Edit Task";

        editBtn.dataset.id = todo.id;
        editBtn.dataset.action = "edit";



        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete-btn";

        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';

        deleteBtn.title = "Delete Task";

        deleteBtn.dataset.id = todo.id;
        deleteBtn.dataset.action = "delete";



        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);


        li.appendChild(span);
        li.appendChild(dateInfo);
        li.appendChild(actions);



        if (todo.completed) {
            completedList.appendChild(li);
        } else {
            pendingList.appendChild(li);
        }

    });



    const completed = todos.filter(function(todo) {
        return todo.completed;
    }).length;

    totalTasks.textContent = todos.length;

    completedTasks.textContent = completed;

    remainingTasks.textContent = todos.length - completed;



    pendingEmpty.style.display =
        todos.some(todo => !todo.completed) ? "none" : "block";

    completedEmpty.style.display =
        completed > 0 ? "none" : "block";

}



function addTodo() {

    const text = todoInput.value.trim();

    const deadline = deadlineInput.value;

    if (text === "") {
        alert("Please enter your task!");
        return;
    }

    if (deadline === "") {
        alert("Please select your task deadline!");
        return;
    }

    if (new Date(deadline) <= new Date()) {
        alert("Please select a future date and time!");
        return;
    }


    const newTodo = {

        id: Date.now(),

        text: text,

        completed: false,

        createdAt: new Date().toISOString(),

        deadline: new Date(deadline).toISOString(),

        completedAt: null

    };


    todos.push(newTodo);

    saveTodos();

    renderTodos();

    todoInput.value = "";

    deadlineInput.value = "";

    todoInput.focus();

}



addBtn.addEventListener("click", addTodo);



todoInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTodo();
    }

});



function handleTaskAction(event) {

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

        if (todo.completed) {

            todo.completedAt = new Date().toISOString();

        } else {

            todo.completedAt = null;

        }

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

}



pendingList.addEventListener("click", handleTaskAction);

completedList.addEventListener("click", handleTaskAction);



renderTodos();
