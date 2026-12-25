import { useState } from "react";

const STATUS_OPTIONS = ["Want to Read", "Reading", "Finished", "Abandoned"];

const emptyBook = {
  title: "",
  author: "",
  genre: "",
  status: "Want to Read",
  totalPages: "",
  currentPage: "",
  rating: "",
  startDate: "",
  finishDate: "",
  notes: "",
};

export default function BookForm({ initialValues, onSubmit, submitLabel = "Save Book" }) {
  const [form, setForm] = useState({ ...emptyBook, ...initialValues });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim() || !form.author.trim()) {
      setError("Title and author are required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        totalPages: form.totalPages ? Number(form.totalPages) : null,
        currentPage: form.currentPage ? Number(form.currentPage) : 0,
        rating: form.rating ? Number(form.rating) : null,
        startDate: form.startDate || null,
        finishDate: form.finishDate || null,
      };
      await onSubmit(payload);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      {error && <div className="alert-error">{error}</div>}

      <div className="form-grid">
        <label>
          Title *
          <input name="title" value={form.title} onChange={handleChange} placeholder="The Hobbit" />
        </label>
        <label>
          Author *
          <input name="author" value={form.author} onChange={handleChange} placeholder="J.R.R. Tolkien" />
        </label>
        <label>
          Genre
          <input name="genre" value={form.genre} onChange={handleChange} placeholder="Fantasy" />
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label>
          Total Pages
          <input type="number" min="0" name="totalPages" value={form.totalPages} onChange={handleChange} />
        </label>
        <label>
          Current Page
          <input type="number" min="0" name="currentPage" value={form.currentPage} onChange={handleChange} />
        </label>
        <label>
          Rating (1–5)
          <input type="number" min="1" max="5" name="rating" value={form.rating} onChange={handleChange} />
        </label>
        <label>
          Start Date
          <input type="date" name="startDate" value={form.startDate?.slice(0, 10) || ""} onChange={handleChange} />
        </label>
        <label>
          Finish Date
          <input type="date" name="finishDate" value={form.finishDate?.slice(0, 10) || ""} onChange={handleChange} />
        </label>
      </div>

      <label className="notes-label">
        Notes
        <textarea name="notes" rows={4} value={form.notes} onChange={handleChange} placeholder="Thoughts, quotes, favorite chapters..." />
      </label>

      <button type="submit" className="btn-primary" disabled={saving}>
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
