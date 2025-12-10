// server.js - main server file
const express = require("express");
const cors = require("cors");
const bodyParser = require("express").json;

const employeesRouter = require("./routes/employees");

const app = express();
app.use(cors());
app.use(bodyParser()); // parse JSON body

// mount the employees routes at /api/employees
app.use("/api/employees", employeesRouter);

// simple root message
app.get("/", (req, res) => res.send("Employee API is running"));

// start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
