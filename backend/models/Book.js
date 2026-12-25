const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    genre: { type: String, default: "", trim: true },
    status: {
      type: String,
      required: true,
      enum: ["Want to Read", "Reading", "Finished", "Abandoned"],
      default: "Want to Read",
    },
    totalPages: { type: Number, default: null, min: 0 },
    currentPage: { type: Number, default: 0, min: 0 },
    rating: { type: Number, default: null, min: 1, max: 5 },
    startDate: { type: Date, default: null },
    finishDate: { type: Date, default: null },
    notes: { type: String, default: "" },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
