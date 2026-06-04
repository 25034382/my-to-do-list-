function addTask() {
    let taskText = document.getElementById("taskInput").value;
    let timeText = document.getElementById("timeInput").value;

    if (taskText === "") return;

    let taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    // Task Text
    let taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    // Time
    let timeSpan = document.createElement("span");
    timeSpan.textContent = timeText;

    // Checkbox
    let checkSpan = document.createElement("span");
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    checkbox.onclick = function () {
        taskSpan.classList.toggle("completed");
    };

    checkSpan.appendChild(checkbox);

    // Delete button
    let deleteSpan = document.createElement("span");
    let delBtn = document.createElement("button");
    delBtn.textContent = "X";

    delBtn.onclick = function () {
        taskDiv.remove();
    };

    deleteSpan.appendChild(delBtn);

    // Add to row
    taskDiv.appendChild(taskSpan);
    taskDiv.appendChild(timeSpan);
    taskDiv.appendChild(checkSpan);
    taskDiv.appendChild(deleteSpan);

    document.getElementById("taskList").appendChild(taskDiv);

    // Clear input
    document.getElementById("taskInput").value = "";
    document.getElementById("timeInput").value = "";
}