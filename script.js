const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
    if (input.value === "") {
        alert("Enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = input.value;

    // Mark complete
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "X";

    delBtn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(delBtn);
    list.appendChild(li);

    input.value = "";
}