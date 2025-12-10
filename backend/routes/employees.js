// employees.js - defines API endpoints for CRUD operations
const express = require("express");
const router = express.Router();
const db = require("../db");

// READ all employees
router.get("/", (req, res) => {
  db.all("SELECT * FROM employees", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// CREATE new employee
router.post("/", (req, res) => {
  const { name, role, salary } = req.body;
  const sql = "INSERT INTO employees (name, role, salary) VALUES (?, ?, ?)";
  db.run(sql, [name, role, salary], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    // `this.lastID` is the id of the inserted row
    res.json({ id: this.lastID, name, role, salary });
  });
});

// UPDATE employee by id
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, role, salary } = req.body;
  const sql = "UPDATE employees SET name = ?, role = ?, salary = ? WHERE id = ?";
  db.run(sql, [name, role, salary, id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: "Not found" });
    res.json({ id: Number(id), name, role, salary });
  });
});

// DELETE employee by id
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM employees WHERE id = ?";
  db.run(sql, [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: "Not found" });
    res.json({ deletedId: Number(id) });
  });
});

module.exports = router;
