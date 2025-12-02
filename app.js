require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// DB Connection
const db = require("./config/db");
db.getConnection()
  .then(() => console.log("Database Connected Successfully"))
  .catch(err => console.log("DB Connection Error:", err));

// Routes
app.use("/api/students", require("./routes/studentRoutes"));

module.exports = app;
