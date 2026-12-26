//setup save task function 
function loadTask(){
    const savedTasks =localStorage.getItem("Taskflows Tasks");
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

    displayTasks();
}
loadTask();
