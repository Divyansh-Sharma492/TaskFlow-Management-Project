function updateDashboard() {
    console.log(".");

    const total = tasks.length;
    console.log("Total Tasks:", total);
console.log("All Tasks:", tasks);


    const completed = tasks.filter(function(task) {
        return task.status === "Completed";
    }).length;

    const pending = tasks.filter(function(task) {
        return task.status === "Pending";
    }).length;
    const inProgress = tasks.filter(function(task) {
    return task.status === "In Progress";
}).length;
    //development error functionalities
const overdue = tasks.filter(function(task) {
    return (
        task.deadline < new Date().toISOString().split("T")[0] &&
        task.status !== "Completed"
    );
}).length;


    const developmentErrors = tasks.filter(function(task) {
        return task.developmentError === true;
    }).length;

    const tasksToFix = tasks.filter(function(task) {
        return task.needsFix === true;
    }).length;

    const completionRate = total === 0
        ? 0
        : Math.round((completed / total) * 100);
     const taskVelocity = completed;
  document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("inProgressTasks").textContent = inProgress;
    document.getElementById("completionRate").textContent = completionRate + "%";
document.getElementById("overdueTasks").textContent = overdue;
    document.getElementById("developmentErrors").textContent = developmentErrors;
    document.getElementById("tasksToFix").textContent = tasksToFix;
    document.getElementById("taskVelocity").textContent = taskVelocity;

}

// Show tasks that need fixing
function showTasksToFix() {
    const tasksToFixList = tasks.filter(function(task) {
        return task.needsFix === true;
    });

    if (tasksToFixList.length === 0) {
        alert("No tasks need fixing!");
        return;
    }

    alert("Tasks needing fixes: " + tasksToFixList.length);
}

// Fix Error button
const fixErrorBtn = document.getElementById("fixErrorBtn");

if (fixErrorBtn) {
    fixErrorBtn.addEventListener("click", showTasksToFix);
}
