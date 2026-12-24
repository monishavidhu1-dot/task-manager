let total = 0;
let completed = 0;

function addTask() {
    let taskInput = document.getElementById("task");
    let taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    let taskList = document.getElementById("taskList");

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = taskName;
    span.className = "task-name";

    // Complete Button
    let doneBtn = document.createElement("button");
    doneBtn.innerText = "Done";
    doneBtn.className = "done";

    doneBtn.onclick = function () {
        if (!span.classList.contains("completed")) {
            span.classList.add("completed");
            completed++;
            updateSummary();
            doneBtn.innerText = "Completed";
            doneBtn.disabled = true;
        }
    };

    // Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete";

    deleteBtn.onclick = function () {
        if (span.classList.contains("completed")) {
            completed--;
        }

        li.remove();
        total--;
        updateSummary();
    };

    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    total++;
    updateSummary();

    taskInput.value = "";
}

function updateSummary() {
    document.getElementById("total").innerText = total;

    document.getElementById("completed").innerText = completed;

    document.getElementById("pending").innerText = total - completed;
}