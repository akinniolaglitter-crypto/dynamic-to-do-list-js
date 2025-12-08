document.addEventListener('DOMContentLoaded', () => {
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    addButton.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    loadTasks();  // Load tasks from local storage on page load
});

function addTask() {
    const taskInput = document.getElementById('task-input');
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create task element
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create Remove Button
    const removeButton = document.createElement('button');
    removeButton.textContent = "Remove";
    removeButton.classList.add('remove-btn');
    removeButton.addEventListener('click', () => removeTask(li, taskText));

    li.appendChild(removeButton);

    // Append task to the list
    const taskList = document.getElementById('task-list');
    taskList.appendChild(li);

    // Clear the input field
    taskInput.value = '';

    // Save task to localStorage
    saveTaskToLocalStorage(taskText);
}

function removeTask(taskElement, taskText) {
    // Remove task from DOM
    taskElement.remove();

    // Remove task from Local Storage
    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks = tasks.filter(task => task !== taskText);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function saveTaskToLocalStorage(taskText) {
    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.push(taskText);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.forEach(taskText => {
        const li = document.createElement('li');
        li.textContent = taskText;

        const removeButton = document.createElement('button');
        removeButton.textContent = "Remove";
        removeButton.classList.add('remove-btn');
        removeButton.addEventListener('click', () => removeTask(li, taskText));

        li.appendChild(removeButton);
        document.getElementById('task-list').appendChild(li);
    });
}
