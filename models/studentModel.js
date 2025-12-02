const db = require("../config/db"); // your MySQL connection

const Student = {
  create: async (name, email) => {
    const [result] = await db.query(
      "INSERT INTO students (name, email) VALUES (?, ?)",
      [name, email]
    );
    return result.insertId;
  },

  getAll: async () => {
    const [rows] = await db.query("SELECT * FROM students");
    return rows;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM students WHERE id = ?", [id]);
    return rows[0];
  }
};

module.exports = Student;
