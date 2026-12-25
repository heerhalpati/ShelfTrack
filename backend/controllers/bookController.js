const mongoose = require("mongoose");
const Book = require("../models/Book");

const isValidId = (id) => mongoose.isValidObjectId(id);

exports.listBooks = async (req, res) => {
  try {
    const books = await Book.find({ owner: req.userId }).sort({ updatedAt: -1 });
    res.json({ success: true, data: books });
  } catch {
    res.status(500).json({ success: false, message: "Could not load your books" });
  }
};

exports.getBook = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    const book = await Book.findOne({ _id: req.params.id, owner: req.userId });
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.json({ success: true, data: book });
  } catch {
    res.status(500).json({ success: false, message: "Could not load book" });
  }
};

exports.createBook = async (req, res) => {
  try {
    const book = await Book.create({ ...req.body, owner: req.userId });
    res.status(201).json({ success: true, message: "Book added to your shelf", data: book });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.name === "ValidationError" ? Object.values(err.errors)[0].message : "Could not add book",
    });
  }
};

exports.updateBook = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    const book = await Book.findOneAndUpdate(
      { _id: req.params.id, owner: req.userId },
      req.body,
      { new: true, runValidators: true }
    );
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.json({ success: true, message: "Book updated", data: book });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.name === "ValidationError" ? Object.values(err.errors)[0].message : "Could not update book",
    });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    const book = await Book.findOneAndDelete({ _id: req.params.id, owner: req.userId });
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.json({ success: true, message: "Book removed from your shelf" });
  } catch {
    res.status(400).json({ success: false, message: "Could not remove book" });
  }
};

exports.getStats = async (req, res) => {
  try {
    const books = await Book.find({ owner: req.userId });
    const byStatus = books.reduce((acc, b) => {
      acc[b.status] = (acc[b.status] || 0) + 1;
      return acc;
    }, {});
    const rated = books.filter((b) => b.rating);
    const avgRating = rated.length
      ? Number((rated.reduce((s, b) => s + b.rating, 0) / rated.length).toFixed(2))
      : null;
    const pagesRead = books
      .filter((b) => b.status === "Finished")
      .reduce((s, b) => s + (b.totalPages || 0), 0);

    res.json({
      success: true,
      data: {
        total: books.length,
        byStatus,
        avgRating,
        pagesRead,
      },
    });
  } catch {
    res.status(500).json({ success: false, message: "Could not load stats" });
  }
};
