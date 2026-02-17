let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
    });

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <div style="flex:1;">
                <strong>${task.text}</strong> &nbsp; | &nbsp; 
                <small>${task.time ? task.time : "No time"}</small>
            </div>
            <div>
                <button onclick="toggleComplete(${index})">✔</button>
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">X</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    document.getElementById("taskCount").innerText =
        `Total Tasks: ${tasks.length}`;
}

function addTask() {
    const input = document.getElementById("taskInput");
    const timeInput = document.getElementById("taskTime");

    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: input.value,
        time: timeInput.value,
        completed: false
    });

    input.value = "";
    timeInput.value = "";

    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Edit task:", tasks[index].text);
    const newTime = prompt("Edit time (HH:MM):", tasks[index].time);

    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText;
        tasks[index].time = newTime;
        saveTasks();
        renderTasks();
    }
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

window.onload = function () {
    renderTasks();
};
