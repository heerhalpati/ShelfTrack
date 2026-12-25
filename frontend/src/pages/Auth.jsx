import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser, registerUser } from "../services/api";

export default function Auth({ type }) {
  const isLogin = type === "login";
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const action = isLogin ? loginUser : registerUser;
      const res = await action(form);
      if (isLogin) {
        localStorage.setItem("st_token", res.token);
        localStorage.setItem("st_user", JSON.stringify(res.user));
        navigate("/");
      } else {
        navigate("/login");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <h1>📚 ShelfTrack</h1>
        <p className="muted">{isLogin ? "Welcome back, reader." : "Start tracking your reading."}</p>

        {error && <div className="alert-error">{error}</div>}

        {!isLogin && (
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
        )}
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Password
          <input type="password" name="password" value={form.password} onChange={handleChange} required minLength={6} />
        </label>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Please wait..." : isLogin ? "Log In" : "Create Account"}
        </button>

        <p className="muted small">
          {isLogin ? (
            <>
              New here? <Link to="/register">Create an account</Link>
            </>
          ) : (
            <>
              Already have an account? <Link to="/login">Log in</Link>
            </>
          )}
        </p>
      </form>
    </div>
  );
}
