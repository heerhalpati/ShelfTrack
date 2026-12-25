import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import { fetchBooks, deleteBook } from "../services/api";

const FILTERS = ["All", "Want to Read", "Reading", "Finished", "Abandoned"];

export default function Books() {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetchBooks()
      .then((res) => setBooks(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this book from your shelf?")) return;
    await deleteBook(id);
    setBooks((prev) => prev.filter((b) => b._id !== id));
  };

  const visible = books
    .filter((b) => filter === "All" || b.status === filter)
    .filter((b) =>
      `${b.title} ${b.author} ${b.genre}`.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <main className="wrap">
      <div className="page-header">
        <h1>My Shelf</h1>
        <input
          className="search-input"
          placeholder="Search title, author, genre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-chip ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Loading your shelf...</p>
      ) : visible.length === 0 ? (
        <p className="muted">No books match here yet.</p>
      ) : (
        <div className="book-grid">
          {visible.map((book) => (
            <BookCard key={book._id} book={book} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </main>
  );
}
