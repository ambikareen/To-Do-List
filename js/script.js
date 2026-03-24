const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

function addTask() {
    const taskValue = taskInput.value.trim();

    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement('li');
    // Important: Bootstrap class 'list-group-item' and flex classes
    li.className = "list-group-item d-flex justify-content-between align-items-center mb-2";

    const span = document.createElement('span');
    span.className = "task-text";
    span.textContent = taskValue;

    span.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    const actionDiv = document.createElement('div');
    actionDiv.className = "actions";

    const editBtn = document.createElement('button');
    editBtn.className = "btn-action edit-btn me-2";
    editBtn.textContent = "Edit";
    editBtn.onclick = function() {
        const newValue = prompt("Edit your task:", span.textContent);
        if (newValue !== null && newValue.trim() !== "") {
            span.textContent = newValue.trim();
        }
    };

    const deleteBtn = document.createElement('button');
    deleteBtn.className = "btn-action delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function() {
        if(confirm("Are you sure you want to delete this task?")) {
            li.remove();
        }
    };

    actionDiv.appendChild(editBtn);
    actionDiv.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(actionDiv);
    
    // This is the critical line that adds the task to the screen
    taskList.appendChild(li);

    taskInput.value = "";
    taskInput.focus();
}

addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});