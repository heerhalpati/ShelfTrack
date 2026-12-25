import { Link } from "react-router-dom";

const statusColors = {
  "Want to Read": "badge-gray",
  Reading: "badge-blue",
  Finished: "badge-green",
  Abandoned: "badge-red",
};

export default function BookCard({ book, onDelete }) {
  const progress =
    book.totalPages && book.currentPage
      ? Math.min(100, Math.round((book.currentPage / book.totalPages) * 100))
      : null;

  return (
    <div className="card book-card">
      <div className="book-card-top">
        <span className={`badge ${statusColors[book.status] || "badge-gray"}`}>
          {book.status}
        </span>
        {book.rating ? <span className="rating">{"★".repeat(book.rating)}</span> : null}
      </div>
      <h3>{book.title}</h3>
      <p className="muted">by {book.author}</p>
      {book.genre && <p className="tag">{book.genre}</p>}

      {progress !== null && (
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
          <span className="progress-label">{progress}%</span>
        </div>
      )}

      <div className="book-card-actions">
        <Link to={`/books/edit/${book._id}`} className="btn-ghost">
          Edit
        </Link>
        <button className="btn-danger-ghost" onClick={() => onDelete(book._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
