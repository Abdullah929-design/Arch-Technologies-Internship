let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.innerHTML = `
            <span class="task-text ${task.completed ? 'completed' : ''}">${escapeHtml(task.text)}</span>
            <div class="task-actions">
                <button class="btn complete-btn" onclick="toggleComplete(${index})">
                    ${task.completed ? 'Undo' : 'Done'}
                </button>
                <button class="btn edit-btn" onclick="startEdit(${index})">Edit</button>
                <button class="btn delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === '') return;
    
    tasks.push({ text, completed: false });
    saveTasks();
    renderTasks();
    taskInput.value = '';
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function startEdit(index) {
    const taskItem = taskList.children[index];
    const taskText = tasks[index].text;
    
    taskItem.innerHTML = `
        <input type="text" class="task-input-edit" id="editInput" value="${escapeHtml(taskText)}">
        <div class="task-actions">
            <button class="btn complete-btn" onclick="saveEdit(${index})">Save</button>
            <button class="btn delete-btn" onclick="renderTasks()">Cancel</button>
        </div>
    `;
    
    document.getElementById('editInput').focus();
}

function saveEdit(index) {
    const editInput = document.getElementById('editInput');
    const newText = editInput.value.trim();
    
    if (newText !== '') {
        tasks[index].text = newText;
        saveTasks();
    }
    renderTasks();
}

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

addBtn.addEventListener('click', addTask);

renderTasks();
