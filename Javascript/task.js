// sort tasks functionality
//filter category functionality

const sortTasks = document.getElementById("sortTasks");
const filterCategory= document.getElementById("filterCategory");

sortTasks.addEventListener("change", function() {

    if (sortTasks.value === "earliest") {
        tasks.sort(function(a, b) {
            return new Date(a.deadline) - new Date(b.deadline);
        });
    }

    else if (sortTasks.value === "latest") {
        tasks.sort(function(a, b) {
            return new Date(b.deadline) - new Date(a.deadline);
        });
    }

    displayTasks();
    saveTasks();

});
filterCategory.addEventListener("change", function() {
    displayTasks();

});


