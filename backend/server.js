const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

// Allow requests from the React frontend.
app.use(cors());

// Parse incoming JSON bodies (so req.body works).
app.use(express.json());

// Routes
app.use("/api/students", studentRoutes);

// MongoDB connection (local)
const MONGO_URL = "mongodb://127.0.0.1:27017/studentDB";

async function startServer() {
  try {
    console.log("Connecting to MongoDB...", MONGO_URL);
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB connected successfully.");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log("API ready:");
      console.log("- POST /api/students (add student)");
      console.log("- GET  /api/students (list students)");
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    console.error(err);
    process.exit(1);
  }
}

startServer();

