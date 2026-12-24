function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.status === "Completed";
    }).length;

    const pending = tasks.filter(function(task) {
        return task.status === "Pending";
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
  document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("completionRate").textContent = completionRate + "%";

    document.getElementById("developmentErrors").textContent = developmentErrors;
    document.getElementById("tasksToFix").textContent = tasksToFix;
}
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
document.getElementById("developmentErrors").textContent = developmentErrors;

const tasksToFix = tasks.filter(function(task) {
    return task.needsFix === true;
}).length;
document.getElementById("tasksToFix").textContent = tasksToFix;
const completed = tasks.filter(function(task) {
    return task.status === "Completed";
}).length;
document.getElementById("completedTasks").textContent = completed;
//velocity functionality

const taskVelocity = tasks.filter(function(task) {
    return task.status === "Completed";
}).length;
document.getElementById("taskVelocity").textContent = taskVelocity;
//error btn
document.getElementById("fixErrorBtn").addEventListener("click", showTasksToFix);
//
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