import { useState, useEffect } from 'react'
import './App.css'
import AddForm from './components/AddForm.jsx'
import BookList from './components/BookList.jsx'

const API = 'http://localhost:3001/api/books'

function App() {
  const [books, setBooks] = useState([])

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setBooks(data))
  }, [])

  const addBook = async (bookData) => {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookData)
    })
    if (res.ok) {
      const newBook = await res.json()
      setBooks(prev => [...prev, newBook])
    }
  }

  const deleteBook = async (id) => {
    const res = await fetch(`${API}/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setBooks(prev => prev.filter(b => b.id !== id))
    }
  }

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">◉</span>
            <span className="logo-text">Kutubxona</span>
          </div>
          <span className="book-count">{books.length} ta kitob</span>
        </div>
      </header>

      <main className="main">
        <AddForm onAdd={addBook} />
        <BookList books={books} onDelete={deleteBook} />
      </main>
    </>
  )
}

export default App