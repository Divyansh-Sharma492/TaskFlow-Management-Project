const taskInput = document.getElementById("taskInput");

const taskCategory = document.getElementById("taskCategory");

const taskDeadline = document.getElementById("taskDeadline");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

let tasks = [];

addTaskBtn.addEventListener("click", function() {

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        name: taskName,
        category: taskCategory.value,
        deadline: taskDeadline.value,
        completed: false
    };

    tasks.push(task);

    displayTasks();

    taskInput.value = "";
    taskDeadline.value = "";

});

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const taskElement = document.createElement("div");

        taskElement.textContent =
            task.name + " - " + task.category;

        taskList.appendChild(taskElement);

    });

}