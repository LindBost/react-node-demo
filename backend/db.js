const Database = require("better-sqlite3");

// Create or open database file
const db = new Database("data.db");

// Create table if not exists with a messages table
db.prepare(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL
  )
`).run();

module.exports = db;