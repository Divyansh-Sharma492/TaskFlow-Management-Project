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