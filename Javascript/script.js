const taskInput = document.getElementById("taskInput");

const taskCategory = document.getElementById("taskCategory");

const taskDeadline = document.getElementById("taskDeadline");

const taskDescription = document.getElementById("taskDescription");

const taskPriority = document.getElementById("taskPriority");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

let tasks = [];
let editTaskId = null;

addTaskBtn.addEventListener("click", function() {

    const taskName = taskInput.value.trim();
    const description = taskDescription.value.trim();
    const category = taskCategory.value;
    const priority = taskPriority.value;
    const deadline = taskDeadline.value;

      if (!taskName || !description || !category || !priority || !deadline) {
        alert("Please fill all task details");
        return;
    }
 // Duplicate validation
const duplicate = tasks.some(function(task) {
    return (
        task.name.toLowerCase() === taskName.toLowerCase() &&
        task.id !== editTaskId
    );
});

     if (duplicate) {
        alert("Task already exists");
        return;
    }
    // Deadline validation

    const today = new Date().toISOString().split("T")[0];

    if (deadline < today) {
        alert("Please select a valid deadline");
        return;
    } 
    //create the task object
const task = {
        id: crypto.randomUUID(),
        name: taskName,
        description: description,
        category: category,
        priority: priority,
        deadline: deadline,
        status: "Pending",
        createdAt: new Date().toISOString(),
        updatedAt: null
    };
   //store task feature

    tasks.push(task);

    displayTasks();
// reset form 
   
    taskInput.value = "";
    taskDescription.value = "";
    taskCategory.value = "";
    taskPriority.value = "";
    taskDeadline.value = "";

});

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const taskElement = document.createElement("div");
        taskElement.className="task-card";
        
        const title = document.createElement("h3");
        title.textContent = task.name;

        const description = document.createElement("p");
        description.textContent = task.description;
   const details = document.createElement("p");
        details.textContent =
            task.category + " | " +
            task.priority + " | " +
            task.status;

        const deadline = document.createElement("p");
        deadline.textContent = "Deadline: " + task.deadline;

        taskElement.append(
            title,
            description,
            details,
            deadline
        );

        taskList.appendChild(taskElement);

        //display tasks;
        function displaytask(){
        taskList.innerHTML = "";

     if (tasks.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "No tasks available. Add your first task.";

        taskList.appendChild(emptyMessage);

        return;
    }
        }
         tasks.forEach(function(task) {

        // Create task card

        const taskElement = document.createElement("div");

        taskElement.className = "task-card";
 
        // Task title

        const title = document.createElement("h3");
         title.textContent =task.name;
          // Task description

        const description = document.createElement("p");

        description.textContent = task.description;

        // Category

        const category = document.createElement("span");

        category.className = "task-category";

        category.textContent = task.category;

        // Priority

        const priority = document.createElement("span");

        priority.className = "task-priority";

        priority.textContent = task.priority;

        // Status

        const status = document.createElement("span");

        status.className = "task-status";

        status.textContent = task.status;

        // Deadline

        const deadline = document.createElement("p");

        deadline.textContent = "Deadline: " + task.deadline;

        // Task ID js

        const taskId = document.createElement("small");
       taskId.textContent = "Task ID: " + task.id;
       // Edit Button

 const editBtn = document.createElement("button");

editBtn.textContent = "Edit";

editBtn.className = "edit-btn";

editBtn.addEventListener("click", function() {
    editTask(task.id);
});


        // Add elements to card
         taskElement.append(
            title,
            description,
            category,
            priority,
            status,
            deadline,
            taskId,
            editBtn
        );

        taskList.appendChild(taskElement);

    

   });
    });
}
function editTask(id) {

    const task = tasks.find(function(task) {
        return task.id === id;
    });

    if (!task) {
        alert("Task not found");
        return;
    }

    taskInput.value = task.name;
    taskDescription.value = task.description;
    taskCategory.value = task.category;
    taskPriority.value = task.priority;
    taskDeadline.value = task.deadline;

    editTaskId = id;

    addTaskBtn.textContent = "Update Task";
}



