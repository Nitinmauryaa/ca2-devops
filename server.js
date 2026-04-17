const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

const todos = [
  { id: 1, text: 'Learn CI/CD basics', done: false },
  { id: 2, text: 'Build a simple todo app', done: true },
];

app.use(express.json());
app.use(express.static('public'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const text = String(req.body.text || '').trim();

  if (!text) {
    return res.status(400).json({ message: 'Todo text is required' });
  }

  const todo = {
    id: Date.now(),
    text,
    done: false,
  };

  todos.push(todo);
  res.status(201).json(todo);
});

app.patch('/api/todos/:id', (req, res) => {
  const todo = todos.find((item) => item.id === Number(req.params.id));

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  todo.done = Boolean(req.body.done);
  res.json(todo);
});

app.delete('/api/todos/:id', (req, res) => {
  const index = todos.findIndex((item) => item.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  todos.splice(index, 1);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Todo app running on http://localhost:${port}`);
});
