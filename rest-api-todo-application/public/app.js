const API = '/api/tasks';
const form = document.querySelector('#taskForm');
const titleInput = document.querySelector('#titleInput');
const descriptionInput = document.querySelector('#descriptionInput');
const dueDateInput = document.querySelector('#dueDateInput');
const taskList = document.querySelector('#taskList');
const message = document.querySelector('#message');
let tasks = [];
let filter = 'all';

document.querySelector('#todayLabel').textContent = new Date().toLocaleDateString(undefined, {weekday:'short', month:'short', day:'numeric'});

function showMessage(text) {
  message.textContent = text;
  window.setTimeout(() => { if (message.textContent === text) message.textContent = ''; }, 2500);
}
async function request(url, options={}) {
  const response = await fetch(url, {headers:{'Content-Type':'application/json'}, ...options});
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}
async function loadTasks() {
  try { tasks = await request(API); render(); }
  catch (error) {
    taskList.innerHTML = `<div class="empty-state"><div class="empty-icon">!</div><h3>Could not load tasks</h3><p>${escapeHtml(error.message)}. Check that MongoDB is running.</p></div>`;
  }
}
function escapeHtml(value='') {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function render() {
  document.querySelector('#totalCount').textContent = tasks.length;
  document.querySelector('#activeCount').textContent = tasks.filter(t => !t.completed).length;
  document.querySelector('#doneCount').textContent = tasks.filter(t => t.completed).length;
  const visible = tasks.filter(t => filter === 'all' || (filter === 'active' && !t.completed) || (filter === 'completed' && t.completed));
  if (!visible.length) {
    taskList.innerHTML = `<div class="empty-state"><div class="empty-icon">✦</div><h3>${tasks.length ? 'Nothing in this filter' : 'You’re all caught up'}</h3><p>${tasks.length ? 'Try another filter.' : 'Add your first task above to get started.'}</p></div>`;
    return;
  }
  taskList.innerHTML = visible.map(task => {
    const date = task.dueDate ? new Date(task.dueDate).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}) : '';
    return `<article class="task-item ${task.completed ? 'completed' : ''}">
      <input class="task-check" type="checkbox" ${task.completed ? 'checked' : ''} aria-label="Mark ${escapeHtml(task.title)} completed" data-action="toggle" data-id="${task._id}">
      <div class="task-content"><div class="task-title">${escapeHtml(task.title)}</div>
      ${task.description ? `<div class="task-description">${escapeHtml(task.description)}</div>` : ''}
      ${date ? `<div class="task-meta">◷ Due ${date}</div>` : ''}</div>
      <div class="task-actions"><button class="icon-btn" title="Edit task" aria-label="Edit task" data-action="edit" data-id="${task._id}">✎</button>
      <button class="icon-btn" title="Delete task" aria-label="Delete task" data-action="delete" data-id="${task._id}">×</button></div>
    </article>`;
  }).join('');
}
form.addEventListener('submit', async event => {
  event.preventDefault();
  try {
    await request(API, {method:'POST', body:JSON.stringify({title:titleInput.value,description:descriptionInput.value,dueDate:dueDateInput.value || null})});
    form.reset(); await loadTasks(); showMessage('Task added successfully.');
  } catch (error) { showMessage(error.message); }
});
document.querySelector('.filters').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  filter = button.dataset.filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === button));
  render();
});
taskList.addEventListener('change', async event => {
  const control = event.target.closest('[data-action="toggle"]');
  if (!control) return;
  try { await request(`${API}/${control.dataset.id}`, {method:'PATCH',body:JSON.stringify({completed:control.checked})}); await loadTasks(); }
  catch (error) { showMessage(error.message); }
});
taskList.addEventListener('click', async event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const task = tasks.find(t => t._id === button.dataset.id);
  if (!task) return;
  if (button.dataset.action === 'delete') {
    if (!confirm(`Delete “${task.title}”?`)) return;
    try { await request(`${API}/${task._id}`,{method:'DELETE'}); await loadTasks(); showMessage('Task deleted.'); }
    catch(error){showMessage(error.message);}
  }
  if (button.dataset.action === 'edit') {
    const title = prompt('Edit task title:', task.title);
    if (title === null) return;
    const cleanTitle = title.trim();
    if (!cleanTitle) { showMessage('Title cannot be empty.'); return; }
    const description = prompt('Edit task note:', task.description || '');
    if (description === null) return;
    try { await request(`${API}/${task._id}`,{method:'PATCH',body:JSON.stringify({title:cleanTitle,description})}); await loadTasks(); showMessage('Task updated.'); }
    catch(error){showMessage(error.message);}
  }
});
loadTasks();
