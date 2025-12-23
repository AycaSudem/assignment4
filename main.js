import { Task, TaskManager } from './taskManager.js';
import { fetchTasks } from './api.js';


const loadBtn = document.getElementById('loadTasksBtn');
const statusEl = document.getElementById('statusMessage');
const taskListEl = document.getElementById('taskList');


const taskManager = new TaskManager();


function renderTasks() {
  
  taskListEl.innerHTML = '';

  taskManager.tasks.forEach(task => {
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task';
    if (task.completed) taskDiv.classList.add('completed');

    const titleSpan = document.createElement('span');
    titleSpan.textContent = task.title;

    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = 'Toggle';
    toggleBtn.addEventListener('click', () => {
      taskManager.toggleTask(task.id);
      renderTasks();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
      taskManager.removeTask(task.id);
      renderTasks();
    });

    taskDiv.appendChild(titleSpan);
    taskDiv.appendChild(toggleBtn);
    taskDiv.appendChild(deleteBtn);

    taskListEl.appendChild(taskDiv);
  });
}


async function loadAndRenderTasks() {
  statusEl.textContent = 'Loading tasks...';

  try {
    
    const rawTasks = await fetchTasks();

    
    const jsonStr = JSON.stringify(rawTasks);
    const parsedTasks = JSON.parse(jsonStr);

    
    const tasks = parsedTasks.map(data => new Task(data.id, data.title, data.completed));

    
    taskManager.setTasks(tasks);

    
    renderTasks();
    statusEl.textContent = '';
  } catch (error) {
    statusEl.textContent = '❌ Failed to load tasks.';
    console.error(error);
  }
}


loadBtn.addEventListener('click', loadAndRenderTasks);