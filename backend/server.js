// backend/server.js
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage
let storedData = "";

// POST /api/data → store a new message
app.post("/api/data", (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  const stmt = db.prepare("INSERT INTO messages (text) VALUES (?)");
  const result = stmt.run(text);

  res.json({ message: "Data stored successfully", id: result.lastInsertRowid });
});

// GET /api/data → get all messages
app.get("/api/data", (req, res) => {
  const rows = db.prepare("SELECT * FROM messages ORDER BY id DESC").all();
  res.json(rows);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});