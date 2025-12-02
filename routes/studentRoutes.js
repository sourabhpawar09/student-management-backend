const express = require("express");
const router = express.Router();
const { addStudent, getAllStudents, getStudentById } = require("../controllers/studentController");

// POST /api/students/add
router.post("/add", addStudent);

// GET /api/students
router.get("/", getAllStudents);

// GET /api/students/:id
router.get("/:id", getStudentById);

module.exports = router;
