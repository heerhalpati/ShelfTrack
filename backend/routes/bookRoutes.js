const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/authMiddleware");
const books = require("../controllers/bookController");

router.use(requireAuth);

router.get("/stats", books.getStats);
router.route("/").get(books.listBooks).post(books.createBook);
router.route("/:id").get(books.getBook).put(books.updateBook).delete(books.deleteBook);

module.exports = router;
