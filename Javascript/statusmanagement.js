  const STATUS_ORDER = ["Pending", "In Progress", "Completed"];
function getNextStatus(currentStatus) {
    const idx = STATUS_ORDER.indexOf(currentStatus);
    return STATUS_ORDER[(idx + 1) % STATUS_ORDER.length];
}
function getStatusClass(status) {if (status === "Completed") return "completed";
    if (status === "In Progress") return "in-progress";
    return "pending";
}
function getPriorityClass(priority) {
    const normalized = (priority || "low").toLowerCase();
    if (normalized === "high") return "high";
    if (normalized === "medium") return "medium";
    return "low";
}
function isTaskOverdue(task) {
    if (!task.deadline || task.status === "Completed") return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(`${task.deadline}T00:00:00`);
    return due < today;
}
function formatDate(dateStr) {
    if (!dateStr) return "No deadline";
    const d = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}