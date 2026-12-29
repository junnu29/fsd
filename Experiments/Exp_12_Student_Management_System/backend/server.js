require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");
const Student = require("./models/Student");

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB";

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    dbConnected: mongoose.connection.readyState === 1
  });
});

// GET all students (supports optional ?search= and ?branch=)
app.get("/api/students", async (req, res) => {
  try {
    const { search, branch } = req.query;
    const filter = {};
    if (branch && branch !== "ALL") {
      filter.branch = branch;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [{ name: regex }, { email: regex }, { branch: regex }];
    }
    const students = await Student.find(filter).sort({ rollNo: 1 });
    res.json({ success: true, data: students });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create student
app.post("/api/students", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, data: student });
  } catch (err) {
    const status = err.code === 11000 ? 409 : 400;
    const message = err.code === 11000 ? "Roll number already exists" : err.message;
    res.status(status).json({ success: false, message });
  }
});

// PUT update student by ID
app.put("/api/students/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID" });
    }
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    const status = err.code === 11000 ? 409 : 400;
    res.status(status).json({ success: false, message: err.message });
  }
});

// DELETE student by ID
app.delete("/api/students/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID" });
    }
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({ success: true, message: "Student deleted", data: deleted });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Serve built React frontend in production / Docker / Render
const publicDist = path.join(__dirname, "public");
const siblingDist = path.join(__dirname, "..", "frontend", "dist");
const staticDir = fs.existsSync(publicDist)
  ? publicDist
  : fs.existsSync(siblingDist)
    ? siblingDist
    : null;

if (staticDir) {
  app.use(express.static(staticDir));
  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(staticDir, "index.html"));
  });
}

async function start() {
  await mongoose.connect(MONGO_URI);
  console.log("SMS Backend connected to MongoDB:", MONGO_URI);
  app.listen(PORT, () => {
    console.log(`SMS server running on port ${PORT}`);
  });
}

if (require.main === module) {
  start().catch((err) => {
    console.error("Failed to start SMS backend:", err);
    process.exit(1);
  });
}

module.exports = app;
