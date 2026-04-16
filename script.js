// Load tasks when page loads
window.onload = loadTasks;

function addTask() {

let taskInput =
document.getElementById("taskInput");

let taskText =
taskInput.value.trim();

if (taskText === "") {

alert("Enter a task!");

return;

}

let tasks =
getTasks();

tasks.push({

text: taskText,
completed: false

});

saveTasks(tasks);

taskInput.value = "";

renderTasks();

}

function getTasks() {

return JSON.parse(
localStorage.getItem("tasks")
) || [];

}

function saveTasks(tasks) {

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

function loadTasks() {

renderTasks();

}

function renderTasks() {

let tasks = getTasks();

let taskList =
document.getElementById("taskList");

taskList.innerHTML = "";

tasks.forEach(
(task, index) => {

let li =
document.createElement("li");

li.textContent =
task.text;

if (task.completed) {

li.classList.add(
"completed"
);

}

// Toggle complete
li.onclick = () => {

tasks[index].completed =
!tasks[index].completed;

saveTasks(tasks);

renderTasks();

};

// Delete button
let deleteBtn =
document.createElement("button");

deleteBtn.textContent = "X";

deleteBtn.className =
"delete-btn";

deleteBtn.onclick = (e) => {

e.stopPropagation();

tasks.splice(index, 1);

saveTasks(tasks);

renderTasks();

};

li.appendChild(deleteBtn);

taskList.appendChild(li);

});

}