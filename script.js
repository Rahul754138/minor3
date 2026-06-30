// Minimal Todo app: add, display, complete, delete without reload
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('tasks');

let tasks = JSON.parse(localStorage.getItem('todo-tasks') || '[]');

function save(){
  localStorage.setItem('todo-tasks', JSON.stringify(tasks));
}

function render(){
  list.innerHTML = '';
  if(tasks.length === 0){
    const li = document.createElement('li');
    li.className = 'task';
    li.textContent = 'No tasks yet — add one above.';
    li.style.color = '#666';
    list.appendChild(li);
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task' + (task.completed ? ' completed' : '');

    const left = document.createElement('div');
    left.className = 'left';

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = !!task.completed;
    cb.addEventListener('change', () => toggleComplete(task.id));

    const label = document.createElement('label');
    label.textContent = task.text;

    left.appendChild(cb);
    left.appendChild(label);

    const actions = document.createElement('div');
    actions.className = 'actions';
    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.textContent = 'Delete';
    del.addEventListener('click', () => deleteTask(task.id));

    actions.appendChild(del);

    li.appendChild(left);
    li.appendChild(actions);
    list.appendChild(li);
  });
}

function addTask(text){
  const task = { id: Date.now().toString(), text: text.trim(), completed: false };
  tasks.unshift(task);
  save();
  render();
}

function toggleComplete(id){
  const t = tasks.find(x => x.id === id);
  if(!t) return;
  t.completed = !t.completed;
  save();
  render();
}

function deleteTask(id){
  tasks = tasks.filter(x => x.id !== id);
  save();
  render();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const v = input.value;
  if(!v.trim()) return;
  addTask(v);
  input.value = '';
  input.focus();
});

render();
