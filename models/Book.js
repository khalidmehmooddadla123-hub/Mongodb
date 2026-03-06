const mongoose = require("mongoose");

const GENRES = [
  "Fiction",
  "Non-Fiction",
  "Science",
  "History",
  "Fantasy",
  "Science Fiction",
  "Mystery",
  "Thriller",
  "Romance",
  "Biography",
  "Self-Help",
  "Technology",
  "Philosophy",
  "Horror",
  "Adventure",
  "Classic Fiction",
  "Historical Fiction",
  "Dystopian Fiction",
];

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "'title' is required."],
      minlength: [3, "'title' must be at least 3 characters."],
      trim: true,
    },
    author: {
      type: String,
      required: [true, "'author' is required."],
      trim: true,
    },
    year: {
      type: Number,
      required: [true, "'year' is required."],
      min: [1000, "'year' must be at least 1000."],
      max: [new Date().getFullYear(), `'year' cannot exceed ${new Date().getFullYear()}.`],
    },
    genre: {
      type: String,
      required: [true, "'genre' is required."],
      enum: {
        values: GENRES,
        message: `'{{VALUE}}' is not a valid genre. Allowed: ${GENRES.join(", ")}`,
      },
      trim: true,
    },
    pages: {
      type: Number,
      required: [true, "'pages' is required."],
      min: [1, "'pages' must be at least 1."],
    },
    price: {
      type: Number,
      required: [true, "'price' is required."],
      min: [0, "'price' cannot be negative."],
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, 
  }
);


bookSchema.statics.GENRES = GENRES;

module.exports = mongoose.model("Book", bookSchema);