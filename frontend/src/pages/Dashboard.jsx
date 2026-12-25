import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchStats } from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const user = JSON.parse(localStorage.getItem("st_user") || "{}");

  useEffect(() => {
    fetchStats().then((res) => setStats(res.data));
  }, []);

  return (
    <main className="wrap">
      <h1>Welcome back, {user.name?.split(" ")[0]} 👋</h1>
      <p className="muted">Here's how your reading is going.</p>

      {!stats ? (
        <p>Loading stats...</p>
      ) : (
        <div className="stats-grid">
          <div className="card stat-card">
            <span className="stat-number">{stats.total}</span>
            <span className="muted">Total Books</span>
          </div>
          <div className="card stat-card">
            <span className="stat-number">{stats.byStatus["Reading"] || 0}</span>
            <span className="muted">Currently Reading</span>
          </div>
          <div className="card stat-card">
            <span className="stat-number">{stats.byStatus["Finished"] || 0}</span>
            <span className="muted">Finished</span>
          </div>
          <div className="card stat-card">
            <span className="stat-number">{stats.avgRating ?? "–"}</span>
            <span className="muted">Avg Rating</span>
          </div>
          <div className="card stat-card">
            <span className="stat-number">{stats.pagesRead}</span>
            <span className="muted">Pages Read (Finished)</span>
          </div>
        </div>
      )}

      <div className="cta-row">
        <Link to="/books/new" className="btn-primary">
          + Add a Book
        </Link>
        <Link to="/books" className="btn-ghost">
          View My Shelf
        </Link>
      </div>
    </main>
  );
}
