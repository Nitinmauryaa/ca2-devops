const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const status = document.getElementById('status');

async function loadTodos() {
  const response = await fetch('/api/todos');
  const todos = await response.json();
  renderTodos(todos);
}

function renderTodos(todos) {
  list.innerHTML = '';

  if (!todos.length) {
    status.textContent = 'No todos yet.';
    return;
  }

  status.textContent = `${todos.length} todo(s)`;

  todos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = `todo-item ${todo.done ? 'done' : ''}`;

    const text = document.createElement('span');
    text.className = 'text';
    text.textContent = todo.text;

    const actions = document.createElement('div');
    actions.className = 'actions';

    const toggleButton = document.createElement('button');
    toggleButton.className = 'toggle';
    toggleButton.textContent = todo.done ? 'Undo' : 'Done';
    toggleButton.addEventListener('click', async () => {
      await fetch(`/api/todos/${todo.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ done: !todo.done }),
      });
      loadTodos();
    });

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', async () => {
      await fetch(`/api/todos/${todo.id}`, { method: 'DELETE' });
      loadTodos();
    });

    actions.append(toggleButton, deleteButton);
    item.append(text, actions);
    list.appendChild(item);
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    status.textContent = 'Enter a todo before adding.';
    return;
  }

  await fetch('/api/todos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });

  input.value = '';
  loadTodos();
});

loadTodos();
