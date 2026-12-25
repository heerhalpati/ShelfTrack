import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import BookEditor from "./pages/BookEditor";

function PrivateLayout({ children }) {
  return (
    <ProtectedRoute>
      <Navbar />
      {children}
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Auth type="login" />} />
        <Route path="/register" element={<Auth type="register" />} />

        <Route
          path="/"
          element={
            <PrivateLayout>
              <Dashboard />
            </PrivateLayout>
          }
        />
        <Route
          path="/books"
          element={
            <PrivateLayout>
              <Books />
            </PrivateLayout>
          }
        />
        <Route
          path="/books/new"
          element={
            <PrivateLayout>
              <BookEditor />
            </PrivateLayout>
          }
        />
        <Route
          path="/books/edit/:id"
          element={
            <PrivateLayout>
              <BookEditor editing />
            </PrivateLayout>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
