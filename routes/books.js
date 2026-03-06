


const express = require("express");
const router  = express.Router();
const Book    = require("../models/Book");

function parseMongooseErrors(err) {
  if (err.name === "ValidationError") {
    return Object.values(err.errors).map((e) => e.message);
  }
  if (err.name === "CastError") {
    return [`Invalid ID format: "${err.value}"`];
  }
  return [err.message];
}


router.get("/genres", (req, res) => {
  res.status(200).json({ success: true, data: Book.schema.statics?.GENRES ?? [] });
});


router.get("/genre/:genre", async (req, res, next) => {
  try {
    const books = await Book.find({
      genre: { $regex: new RegExp(`^${req.params.genre}$`, "i") },
    });
    res.status(200).json({ success: true, count: books.length, data: books });
  } catch (err) {
    next(err);
  }
});


router.get("/search", async (req, res, next) => {
  try {
    const { title } = req.query;
    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Query parameter 'title' is required.",
      });
    }
    const books = await Book.find({
      title: { $regex: title, $options: "i" },
    });
    res.status(200).json({ success: true, count: books.length, data: books });
  } catch (err) {
    next(err);
  }
});


router.get("/", async (req, res, next) => {
  try {
    const { genre, author, sort, inStock } = req.query;
    const filter = {};

    if (genre)   filter.genre  = { $regex: genre,  $options: "i" };
    if (author)  filter.author = { $regex: author, $options: "i" };
    if (inStock !== undefined) filter.inStock = inStock === "true";

    let sortObj = {};
    if (sort === "year")   sortObj = { year: 1 };
    if (sort === "pages")  sortObj = { pages: 1 };
    if (sort === "title")  sortObj = { title: 1 };
    if (sort === "price")  sortObj = { price: 1 };

    const books = await Book.find(filter).sort(sortObj);
    res.status(200).json({ success: true, count: books.length, data: books });
  } catch (err) {
    next(err);
  }
});


router.get("/:id", async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: `Book with ID ${req.params.id} not found.`,
      });
    }
    res.status(200).json({ success: true, data: book });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: `Invalid ID format: "${req.params.id}"`,
      });
    }
    next(err);
  }
});


router.post("/", async (req, res, next) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({
      success: true,
      message: "Book created successfully.",
      data: book,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation failed.",
        errors: parseMongooseErrors(err),
      });
    }
    next(err);
  }
});


router.put("/:id", async (req, res, next) => {
  try {
   
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!book) {
      return res.status(404).json({
        success: false,
        message: `Book with ID ${req.params.id} not found.`,
      });
    }
    res.status(200).json({
      success: true,
      message: "Book updated successfully.",
      data: book,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation failed.",
        errors: parseMongooseErrors(err),
      });
    }
    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: `Invalid ID format: "${req.params.id}"`,
      });
    }
    next(err);
  }
});


router.delete("/:id", async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: `Book with ID ${req.params.id} not found.`,
      });
    }
    res.status(200).json({
      success: true,
      message: `Book "${book.title}" deleted successfully.`,
      data: book,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: `Invalid ID format: "${req.params.id}"`,
      });
    }
    next(err);
  }
});

module.exports = router;



