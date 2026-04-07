function BookCard({ book, onDelete }) {
  return (
    <div className="book-card">
      <button className="btn-delete" onClick={() => onDelete(book.id)}>✕</button>
      <div className="book-title">{book.title}</div>
      <div className="book-author">{book.author}</div>
      <div className="book-meta">
        <span className="tag">{book.genre}</span>
        <span className="book-year">{book.year}</span>
      </div>
    </div>
  )
}

export default BookCard