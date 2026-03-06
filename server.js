


require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./db");
const logger = require("./middleware/logger");
const { notFound, errorHandler } = require("./middleware/errorHandler");
const booksRouter = require("./routes/books");

connectDB();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(logger);

app.use(express.static(path.join(__dirname, "public")));

app.use("/api/books", booksRouter);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "📚 Books API is running!",
    timestamp: new Date().toISOString(),
    port: PORT,
    
    database: "MongoDB (Mongoose)",
  });
});

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log("\x1b[36m");
  console.log("╔══════════════════════════════════════════╗");
  console.log("║       📚  Books REST API Server           ║");
  console.log("╠══════════════════════════════════════════╣");
  console.log(`║  🚀  Running  →  http://localhost:${PORT}     ║`);
  console.log(`║  📖  API      →  http://localhost:${PORT}/api/books ║`);
  console.log(`║  🍃  DB       → MongoDB (Mongoose)       ║`);
  console.log("╚══════════════════════════════════════════╝");
  console.log("\x1b[0m");
});

module.exports = app;