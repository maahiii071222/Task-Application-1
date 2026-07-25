const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the backend!', time: new Date().toISOString() });
});

let nextId = 4;
const content = [
  {
    id: 1,
    title: 'Welcome to Sample Docker App',
    body: 'This content item was seeded on server startup to show what generated static content looks like.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: 'Dockerized Frontend + Backend',
    body: 'The frontend is served by nginx and the backend is an Express API, both running in their own containers.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: 'Try Generating Content',
    body: 'Use the "Generate New Content" button on the Content page to call the API and add a new static content block.',
    createdAt: new Date().toISOString(),
  },
];

const SAMPLE_TITLES = [
  'Release Notes',
  'Team Announcement',
  'Feature Spotlight',
  'System Update',
  'Getting Started Guide',
  'Best Practices',
];

const SAMPLE_BODIES = [
  'Generated content items are stored in memory on the backend and served through the content API.',
  'This block was created on demand to demonstrate dynamic generation of static-looking content.',
  'Each item is stamped with the time it was generated so you can tell them apart.',
  'Static content like this could be cached, exported, or rendered at build time in a real application.',
];

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

app.get('/api/content', (req, res) => {
  res.json({ items: content });
});

app.get('/api/content/:id', (req, res) => {
  const item = content.find((c) => c.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Content not found' });
  res.json(item);
});

app.post('/api/content', (req, res) => {
  const { title, body } = req.body || {};
  if (!title || !body) {
    return res.status(400).json({ error: 'title and body are required' });
  }
  const item = { id: nextId++, title, body, createdAt: new Date().toISOString() };
  content.push(item);
  res.status(201).json(item);
});

app.post('/api/content/generate', (req, res) => {
  const item = {
    id: nextId++,
    title: `${randomFrom(SAMPLE_TITLES)} #${nextId - 1}`,
    body: randomFrom(SAMPLE_BODIES),
    createdAt: new Date().toISOString(),
  };
  content.push(item);
  res.status(201).json(item);
});

app.delete('/api/content/:id', (req, res) => {
  const index = content.findIndex((c) => c.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Content not found' });
  const [removed] = content.splice(index, 1);
  res.json(removed);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
