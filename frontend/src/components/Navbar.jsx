import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("st_user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("st_token");
    localStorage.removeItem("st_user");
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          📚 ShelfTrack
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/books">My Shelf</NavLink>
          <NavLink to="/books/new" className="add-link">
            + Add Book
          </NavLink>
        </nav>
        <div className="navbar-user">
          <span>{user.name}</span>
          <button onClick={handleLogout} className="btn-ghost">
            Log out
          </button>
        </div>
      </div>
    </header>
  );
}
