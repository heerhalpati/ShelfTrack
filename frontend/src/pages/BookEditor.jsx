import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BookForm from "../components/BookForm";
import { fetchBook, createBook, updateBook } from "../services/api";

export default function BookEditor({ editing }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(null);

  useEffect(() => {
    if (editing && id) {
      fetchBook(id).then((res) => setInitialValues(res.data));
    }
  }, [editing, id]);

  const handleSubmit = async (payload) => {
    if (editing) {
      await updateBook(id, payload);
    } else {
      await createBook(payload);
    }
    navigate("/books");
  };

  if (editing && !initialValues) {
    return (
      <main className="wrap">
        <p>Loading book...</p>
      </main>
    );
  }

  return (
    <main className="wrap narrow">
      <h1>{editing ? "Edit Book" : "Add a Book"}</h1>
      <BookForm
        initialValues={initialValues || {}}
        onSubmit={handleSubmit}
        submitLabel={editing ? "Save Changes" : "Add to Shelf"}
      />
    </main>
  );
}
