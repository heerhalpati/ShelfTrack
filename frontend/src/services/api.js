import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5050/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("st_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("st_token");
      localStorage.removeItem("st_user");
      if (!window.location.pathname.startsWith("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(err);
  }
);

const unwrap = (promise) => promise.then((res) => res.data);

export const registerUser = (form) => unwrap(api.post("/auth/register", form));
export const loginUser = (form) => unwrap(api.post("/auth/login", form));

export const fetchBooks = () => unwrap(api.get("/books"));
export const fetchBook = (id) => unwrap(api.get(`/books/${id}`));
export const fetchStats = () => unwrap(api.get("/books/stats"));
export const createBook = (form) => unwrap(api.post("/books", form));
export const updateBook = (id, form) => unwrap(api.put(`/books/${id}`, form));
export const deleteBook = (id) => unwrap(api.delete(`/books/${id}`));

export default api;
