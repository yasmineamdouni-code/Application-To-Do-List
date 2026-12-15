const form = document.querySelector('#taskForm'),
      input = document.querySelector('#taskInput'),
      list = document.querySelector('#taskList'),
      remaining = document.querySelector('#remaining');

let tasks = JSON.parse(localStorage.getItem('yasmineTasks') || '[]');
let filter = 'all';

function save() {
  localStorage.setItem('yasmineTasks', JSON.stringify(tasks));
  render();
}

function render() {
  list.innerHTML = '';
  const visible = tasks.filter(t =>
    filter === 'all' ||
    (filter === 'active' && !t.done) ||
    (filter === 'done' && t.done)
  );
  visible.forEach(task => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = task.done;
    check.setAttribute('aria-label', 'Marquer comme terminée');
    check.addEventListener('change', () => {
      task.done = check.checked;
      save();
    });

    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text;

    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = 'Supprimer';
    del.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      save();
    });

    li.append(check, text, del);
    list.append(li);
  });

  const n = tasks.filter(t => !t.done).length;
  remaining.textContent = n + ' tâche' + (n > 1 ? 's' : '') + ' restante' + (n > 1 ? 's' : '');
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, done: false });
  input.value = '';
  save();
  input.focus();
});

document.querySelectorAll('[data-filter]').forEach(btn =>
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b =>
      b.classList.toggle('active', b === btn)
    );
    render();
  })
);

document.querySelector('#clearDone').addEventListener('click', () => {
  tasks = tasks.filter(t => !t.done);
  save();
});

render();