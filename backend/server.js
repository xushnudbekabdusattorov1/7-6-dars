const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3001;
const DB_PATH = path.join(__dirname, 'books.json');

app.use(cors());
app.use(express.json());

function readBooks() {
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

function writeBooks(books) {
  fs.writeFileSync(DB_PATH, JSON.stringify(books, null, 2));
}

// GET /api/books — barcha kitoblarni qaytaradi
app.get('/api/books', (req, res) => {
  const books = readBooks();
  res.json(books);
});

// POST /api/books — yangi kitob qo'shadi
app.post('/api/books', (req, res) => {
  const { title, author, year, genre } = req.body;

  if (!title || !author || !year || !genre) {
    return res.status(400).json({ message: 'Barcha maydonlar to\'ldirilishi shart' });
  }

  const books = readBooks();
  const newBook = {
    id: Date.now(),
    title,
    author,
    year: Number(year),
    genre,
  };

  books.push(newBook);
  writeBooks(books);
  res.status(201).json(newBook);
});

// DELETE /api/books/:id — kitobni o'chiradi
app.delete('/api/books/:id', (req, res) => {
  const books = readBooks();
  const id = Number(req.params.id);
  const filtered = books.filter(book => book.id !== id);

  if (filtered.length === books.length) {
    return res.status(404).json({ message: 'Kitob topilmadi' });
  }

  writeBooks(filtered);
  res.json({ message: 'Kitob o\'chirildi' });
});

app.listen(PORT, () => {
  console.log(`✅ Server ishlamoqda: http://localhost:${PORT}`);
  console.log(`📚 API: http://localhost:${PORT}/api/books`);
});
