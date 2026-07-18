const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const searchInput = document.getElementById("searchInput");
const clearCompleted = document.getElementById("clearCompleted");
const deleteAll = document.getElementById("deleteAll");
const darkMode = document.getElementById("darkMode");
const dateTime = document.getElementById("dateTime");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
    const active = tasks.filter(task => !task.completed).length;
    taskCount.innerText = active + " Tasks Left";
}

function displayDateTime() {
    const now = new Date();
    dateTime.innerText = now.toLocaleString();
}

setInterval(displayDateTime, 1000);
displayDateTime();
function renderTasks() {

    taskList.innerHTML = "";

    const search = searchInput.value.toLowerCase();

    tasks.forEach((task, index) => {

        if (currentFilter === "active" && task.completed) return;

        if (currentFilter === "completed" && !task.completed) return;

        if (!task.text.toLowerCase().includes(search)) return;

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed)
            li.classList.add("completed");

        li.innerHTML = `
        <input type="checkbox"
        ${task.completed ? "checked" : ""}
        onchange="toggleTask(${index})">

        <span>${task.text}</span>

        <div class="actions">

        <button class="edit"
        onclick="editTask(${index})">

        <i class="fa-solid fa-pen"></i>

        </button>

        <button class="delete"
        onclick="deleteTask(${index})">

        <i class="fa-solid fa-trash"></i>

        </button>

        </div>
        `;

        taskList.appendChild(li);

    });

    updateCounter();

    saveTasks();

}
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){

if(e.key==="Enter")
addTask();

});

function addTask(){

const text=taskInput.value.trim();

if(text===""){

alert("Please enter a task");

return;

}

if(tasks.some(task=>task.text.toLowerCase()===text.toLowerCase())){

alert("Task already exists");

return;

}

tasks.push({

text:text,

completed:false

});

taskInput.value="";

renderTasks();

}
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    if (confirm("Delete this task?")) {
        tasks.splice(index, 1);
        renderTasks();
    }
}

function editTask(index) {

    const newTask = prompt("Edit Task", tasks[index].text);

    if (newTask === null) return;

    const text = newTask.trim();

    if (text === "") {
        alert("Task cannot be empty");
        return;
    }

    tasks[index].text = text;

    renderTasks();
}
searchInput.addEventListener("keyup", renderTasks);

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", function () {

        document
        .querySelectorAll(".filter-btn")
        .forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        renderTasks();

    });

});
clearCompleted.addEventListener("click", function () {

    tasks = tasks.filter(task => !task.completed);

    renderTasks();

});

deleteAll.addEventListener("click", function () {

    if (confirm("Delete all tasks?")) {

        tasks = [];

        renderTasks();

    }

});
darkMode.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        darkMode.innerHTML = "☀️";

    } else {

        darkMode.innerHTML = "🌙";

    }

});
renderTasks();