const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware для парсинга JSON
app.use(express.json());

// Хранилище ссылок в памяти
let links = [];
let currentLinkId = 1;

// GET / - получить последнюю добавленную ссылку
app.get('/', (req, res) => {
  if (links.length === 0) {
    return res.status(404).json({ error: 'No links found' });
  }
  
  // Возвращаем последнюю добавленную ссылку
  const lastLink = links[links.length - 1];
  res.json({ url: lastLink.url });
});

// GET /all - получить все ссылки
app.get('/all', (req, res) => {
  res.json({ links: links });
});

// GET /:id - получить ссылку по ID
app.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const link = links.find(l => l.id === id);
  
  if (!link) {
    return res.status(404).json({ error: 'Link not found' });
  }
  
  res.json({ url: link.url });
});

// POST / - добавить новую ссылку
app.post('/', (req, res) => {
  const { url } = req.body;
  
  if (url === undefined || url === null || typeof url !== 'string') {
    return res.status(400).json({ error: 'URL is required and must be a string' });
  }
  
  const newLink = {
    id: currentLinkId++,
    url: url,
    createdAt: new Date().toISOString()
  };
  
  links.push(newLink);
  
  res.status(201).json({ 
    message: 'Link added successfully',
    link: { url: newLink.url }
  });
});

// DELETE /:id - удалить ссылку по ID
app.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = links.findIndex(l => l.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Link not found' });
  }
  
  links.splice(index, 1);
  res.json({ message: 'Link deleted successfully' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`\nEndpoints:`);
  console.log(`  GET  /        - Get last added link`);
  console.log(`  GET  /all     - Get all links`);
  console.log(`  GET  /:id     - Get link by ID`);
  console.log(`  POST /        - Add new link`);
  console.log(`  DELETE /:id   - Delete link by ID`);
});
