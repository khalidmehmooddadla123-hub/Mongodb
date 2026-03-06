
const currentYear = new Date().getFullYear();

const validateBook = (req, res, next) => {
  const { title, author, year, genre, pages } = req.body;
  const errors = [];

  if (!title || typeof title !== "string" || !title.trim())
    errors.push("'title' is required and must be a non-empty string.");

  if (!author || typeof author !== "string" || !author.trim())
    errors.push("'author' is required and must be a non-empty string.");

  if (!year) {
    errors.push("'year' is required.");
  } else {
    const y = parseInt(year);
    if (isNaN(y) || y < 1000 || y > currentYear)
      errors.push(`'year' must be between 1000 and ${currentYear}.`);
  }

  if (!genre || typeof genre !== "string" || !genre.trim())
    errors.push("'genre' is required and must be a non-empty string.");

  if (!pages) {
    errors.push("'pages' is required.");
  } else {
    const p = parseInt(pages);
    if (isNaN(p) || p < 1)
      errors.push("'pages' must be a positive integer.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }
  next();
};

const validatePartialBook = (req, res, next) => {
  const { year, pages } = req.body;
  const errors = [];

  if (year !== undefined) {
    const y = parseInt(year);
    if (isNaN(y) || y < 1000 || y > currentYear)
      errors.push(`'year' must be between 1000 and ${currentYear}.`);
  }

  if (pages !== undefined) {
    const p = parseInt(pages);
    if (isNaN(p) || p < 1)
      errors.push("'pages' must be a positive integer.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }
  next();
};

module.exports = { validateBook, validatePartialBook };