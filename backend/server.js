// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage
let storedData = "";

// POST endpoint
app.post("/api/data", (req, res) => {
  const { text } = req.body;
  storedData = text;
  res.json({ message: "Data stored successfully", data: storedData });
});

// GET endpoint
app.get("/api/data", (req, res) => {
  res.json({ data: storedData });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});