// db.js - creates or opens the SQLite database and helps run queries
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// DB file will be stored in backend/employees.db
const dbPath = path.join(__dirname, "employees.db");
const db = new sqlite3.Database(dbPath);

// Create table if it doesn't exist
db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      salary REAL
    )`
  );
});

module.exports = db;
