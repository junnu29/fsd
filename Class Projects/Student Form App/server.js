const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB";

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    rollno: { type: Number, required: true },
    branch: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);

// Display HTML form
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "src", "index.html"));
});

async function handleFormCreate(req, res) {
  try {
    const newStudent = new Student({
      name: req.body.name,
      email: req.body.email,
      rollno: Number(req.body.rollno),
      branch: req.body.branch
    });
    await newStudent.save();
    res.status(201).send("<h1>Student data added successfully</h1><p><a href='/'>Add another student</a> | <a href='/students'>View all students (JSON)</a></p>");
  } catch (err) {
    res.status(400).send(`Error saving student: ${err.message}`);
  }
}

app.post("/addStudent", handleFormCreate);
app.post("/submit", handleFormCreate);

// REST endpoints
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/students", async (req, res) => {
  try {
    const created = await Student.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/students/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true
    });
    if (!updated) return res.status(404).json({ error: "Student not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/students/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student deleted", data: deleted });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function start() {
  await mongoose.connect(MONGO_URI);
  console.log("MongoDB Connected:", MONGO_URI);
  app.listen(PORT, () => {
    console.log(`Student Form App running on http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  start().catch((error) => {
    console.error("Failed to start Student Form App:", error);
    process.exit(1);
  });
}

module.exports = app;
