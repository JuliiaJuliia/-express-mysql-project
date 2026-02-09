import express from 'express';
import db from './db.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// GET /
app.get('/', (req, res) => {
  try {
    res.send('Hello, World!');
  } catch {
    res.status(500).send('Server error');
  }
});

// GET /products
app.get('/products', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

// POST /products
app.post('/products', async (req, res) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  try {
    await db.query(
      'INSERT INTO products (name, price) VALUES (?, ?)',
      [name, price]
    );
    res.json({ message: 'Product added successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
