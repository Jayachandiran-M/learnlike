function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    if (taskInput.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");
    li.innerHTML = `
        <span>${taskInput.value}</span>
        <div>
            <button class="edit-btn" onclick="editTask(this)">Edit</button>
            <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}

function editTask(btn) {
    let currentText = btn.parentElement.previousElementSibling.innerText;
    let newText = prompt("Edit your task:", currentText);

    if (newText !== null && newText.trim() !== "") {
        btn.parentElement.previousElementSibling.innerText = newText;
    }
}
