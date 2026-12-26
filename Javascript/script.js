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
    // Update existing task
if (editTaskId !== null) {

    const existingTask = tasks.find(function(task) {
        return task.id === editTaskId;
    });

    if (!existingTask) {
        alert("Task not found!");
        return;
    }

    existingTask.name = taskName;
    existingTask.description = description;
    existingTask.category = category;
    existingTask.priority = priority;
    existingTask.deadline = deadline;
    existingTask.updatedAt = new Date().toISOString();

    editTaskId = null;
    addTaskBtn.textContent = "Add Task";

    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskDescription.value = "";
    taskCategory.value = "";
    taskPriority.value = "";
    taskDeadline.value = "";

    return;
}
    //create the task object
    const task= {
        id: crypto.randomUUID(),
        name: taskName,
        description: description,
        category: category,
        priority: priority,
        deadline: deadline,
        status: "Pending",
        developmentError: false,
        needsFix: false,
        createdAt: new Date().toISOString(),
        updatedAt: null,
        subtasks:[]
    };
   //store task feature

    tasks.push(task);
saveTasks();
    displayTasks();
// reset form 
   
    taskInput.value = "";
    taskDescription.value = "";
    taskCategory.value = "";
    taskPriority.value = "";
    taskDeadline.value = "";

});
//display tasks operations crud

function displayTasks() {

    taskList.innerHTML = "";
//category filtering 
     const selectedCategory = filterCategory.value;

    const filteredTasks = selectedCategory === ""
        ? tasks
        : tasks.filter(function(task) {
            return task.category === selectedCategory;
        });
       filteredTasks.forEach(function(task) {

        const taskElement = document.createElement("div");
        taskElement.className="task-card";
        
        const title = document.createElement("h3");
        title.textContent = task.name;

        const description = document.createElement("p");
        description.textContent = task.description;

const details = document.createElement("p");
details.textContent = task.category + " | " + task.priority;

// Create status dropdown
const statusSelect = document.createElement("select");

const statuses = ["Pending", "In Progress", "Completed"];

statuses.forEach(function(status) {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;

    if (task.status === status) {
        option.selected = true;
    }

    statusSelect.appendChild(option);
});

// Update task status
statusSelect.addEventListener("change", function() {
    task.status = statusSelect.value;
    task.updatedAt = new Date().toISOString();

    saveTasks();
    displayTasks();
});

        const deadline = document.createElement("p");
        deadline.textContent = "Deadline: " + task.deadline;
// Create Edit button
const editBtn = document.createElement("button");
editBtn.textContent = "Edit";

editBtn.addEventListener("click", function() {
    editTask(task.id);
});
//subtask
const subtaskSection = document.createElement("div");
    subtaskSection.className = "subtask-section";

    const subtaskHeading = document.createElement("h4");
    subtaskHeading.textContent = "Subtasks";

    const subtaskInput = document.createElement("input");
    subtaskInput.type = "text";
    subtaskInput.placeholder = "Enter a subtask";

    const addSubtaskBtn = document.createElement("button");
    addSubtaskBtn.textContent = "Add Subtask";

    subtaskSection.append(
        subtaskHeading,
        subtaskInput,
        addSubtaskBtn
    );
     // Add new subtask
    addSubtaskBtn.addEventListener("click", function() {

        const subtaskName = subtaskInput.value.trim();

        if (subtaskName === "") {
            alert("Please enter a subtask!");
            return;
        }

        if (!task.subtasks) {
            task.subtasks = [];
        }

        task.subtasks.push({
            id: crypto.randomUUID(),
            name: subtaskName,
            completed: false
        });

        saveTasks();
        displayTasks();
    });
     // Display existing subtasks
    task.subtasks = task.subtasks || [];

    task.subtasks.forEach(function(subtask) {

        const subtaskItem = document.createElement("div");

        const subtaskCheckbox = document.createElement("input");
        subtaskCheckbox.type = "checkbox";
        subtaskCheckbox.checked = subtask.completed;

        const subtaskLabel = document.createElement("span");
        subtaskLabel.textContent = subtask.name;

        subtaskCheckbox.addEventListener("change", function() {
            subtask.completed = subtaskCheckbox.checked;

    // Check all subtasks
    const completedCount = task.subtasks.filter(function(item) {
    return item.completed === true;
}).length;

if (completedCount === task.subtasks.length) {
    task.status = "Completed";
}
else if (completedCount > 0) {
    task.status = "In Progress";
}
else {
    task.status = "Pending";
}
task.updatedAt = new Date().toISOString();
saveTasks();
displayTasks();

    // Update main task status
   if (allCompleted) {
    task.status = "Completed";
}
else if (completedCount > 0) {
    task.status = "In Progress";
}
else {
    task.status = "Pending";
}  

    task.updatedAt = new Date().toISOString();

            saveTasks();
            displayTasks();
        });

        subtaskItem.append(subtaskCheckbox, subtaskLabel);
        subtaskSection.appendChild(subtaskItem);
    });


        taskElement.append(
            title,
            description,
            details,
            deadline,
            statusSelect,
            editBtn,
            subtaskSection
        );

        taskList.appendChild(taskElement);
    });
        updateDashboard();
}
// create the delete function  which  agree for our opinion either to delete it ir not
function deleteTask(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) {
        return;
    }

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    displayTasks();

}// crud operations  are currently stores in   tasks array
// they will get disappear when the browser refreshes unless we 
//and for that  reason for persistance storage  we can implement local storage         //display tasks;
       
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
// local storage functions to store 
function saveTasks() {
    localStorage.setItem("taskflowTasks", JSON.stringify(tasks));
}