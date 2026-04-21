const express = require("express");
const Student = require("../models/Student");

const router = express.Router();

// POST /api/students
// Adds a new student to MongoDB.
router.post("/", async (req, res) => {
  try {
    const { name, email, course, age } = req.body;

    // Basic validation (beginner-friendly + clear messages)
    if (!name || !email || !course || age === undefined) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const numericAge = Number(age);
    if (Number.isNaN(numericAge)) {
      return res.status(400).json({ message: "Age must be a number." });
    }

    console.log("Creating student:", { name, email, course, age: numericAge });

    const student = await Student.create({
      name,
      email,
      course,
      age: numericAge
    });

    console.log("Student saved:", student._id.toString());
    return res.status(201).json(student);
  } catch (err) {
    console.error("Error creating student:", err.message);
    console.error(err);
    return res.status(500).json({ message: "Server error while creating student." });
  }
});

// GET /api/students
// Returns all students from MongoDB.
router.get("/", async (_req, res) => {
  try {
    console.log("Fetching all students...");
    const students = await Student.find().sort({ createdAt: -1 });
    return res.json(students);
  } catch (err) {
    console.error("Error fetching students:", err.message);
    console.error(err);
    return res.status(500).json({ message: "Server error while fetching students." });
  }
});

module.exports = router;

