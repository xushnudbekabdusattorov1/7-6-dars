import BookCard from './BookCard.jsx'

function BookList({ books, onDelete }) {
  return (
    <section className="list-section">
      <h2 className="section-title">Kitoblar ro'yxati</h2>
      <div className="book-grid">
        {books.length === 0
          ? <div className="empty-state">Hozircha kitob yo'q</div>
          : books.map(book => (
              <BookCard key={book.id} book={book} onDelete={onDelete} />
            ))
        }
      </div>
    </section>
  )
}

export default BookList