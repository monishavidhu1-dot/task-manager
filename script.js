function addTask() {
  const input = document.getElementById("task");
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  const name = document.createElement("span");
  name.className = "task-name";
  name.textContent = text;

  const done = document.createElement("button");
  done.className = "done";
  done.textContent = "Done";
  done.onclick = () => {
    name.classList.toggle("completed");
    update();
  };

  const del = document.createElement("button");
  del.className = "delete";
  del.textContent = "Delete";
  del.onclick = () => {
    li.remove();
    update();
  };

  li.append(name, done, del);
  document.getElementById("taskList").appendChild(li);
  input.value = "";
  update();
}

function update() {
  const total = document.querySelectorAll("#taskList li").length;
  const completed = document.querySelectorAll("#taskList .completed").length;
  document.getElementById("total").textContent = total;
  document.getElementById("completed").textContent = completed;
  document.getElementById("pending").textContent = total - completed;
}
