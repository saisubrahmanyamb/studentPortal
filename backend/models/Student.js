const mongoose = require("mongoose");

// This schema defines what a "Student" document looks like in MongoDB.
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true
    },
    course: {
      type: String,
      required: [true, "Course is required"],
      trim: true
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [1, "Age must be a positive number"]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);

