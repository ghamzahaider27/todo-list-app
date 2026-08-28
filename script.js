const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load saved tasks when the page opens
loadTasks();

// Add a new task
addTaskBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    createTask(taskText);

    saveTasks();

    taskInput.value = "";
});


// Add task when Enter key is pressed
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTaskBtn.click();
    }
});





// Create a task
function createTask(taskText, isCompleted = false) {
    const li = document.createElement("li");

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    if (isCompleted) {
        taskSpan.classList.add("completed");
    }

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.className = "complete-btn";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    // Complete task
    completeBtn.addEventListener("click", function () {
        taskSpan.classList.toggle("completed");
        saveTasks();
    });

    // Edit task
    editBtn.addEventListener("click", function () {
        const newTask = prompt("Edit your task:", taskSpan.textContent);

        if (newTask !== null && newTask.trim() !== "") {
            taskSpan.textContent = newTask.trim();
            saveTasks();
        }
    });

    // Delete task
    deleteBtn.addEventListener("click", function () {
        li.remove();
        saveTasks();
    });

    li.appendChild(taskSpan);
    li.appendChild(completeBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

// Save tasks in Local Storage
function saveTasks() {
    const tasks = [];

    const taskItems = taskList.querySelectorAll("li");

    taskItems.forEach(function (item) {
        const taskSpan = item.querySelector("span");

        tasks.push({
            text: taskSpan.textContent,
            completed: taskSpan.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from Local Storage
function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(function (task) {
        createTask(task.text, task.completed);
    });
}