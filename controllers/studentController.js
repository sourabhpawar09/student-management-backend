const Student = require("../models/studentModel");

exports.addStudent = async (req, res) => {
  const { name, email } = req.body;

  try {
    const id = await Student.create(name, email);
    res.status(201).json({
      message: "Student added successfully!",
      id
    });
  } catch (err) {
    console.log("DB ERROR >>>", err); // logs the real DB error
    res.status(500).json({ error: "Database error" });
  }
};

exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.getAll();
    res.json(students);
  } catch (err) {
    console.log("DB ERROR >>>", err);
    res.status(500).json({ error: "Database error" });
  }
};

exports.getStudentById = async (req, res) => {
  const { id } = req.params;
  try {
    const student = await Student.getById(id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (err) {
    console.log("DB ERROR >>>", err);
    res.status(500).json({ error: "Database error" });
  }
};
