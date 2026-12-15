const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "students.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function readStudents() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch (error) {
    console.error("Could not read students.json:", error.message);
    return [];
  }
}

function saveStudents(students) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2), "utf8");
}

// Get all student records
app.get("/api/students", (req, res) => {
  res.json(readStudents());
});

// Add a new student record
app.post("/api/students", (req, res) => {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";

  if (!name) {
    return res.status(400).json({ success: false, message: "Student name is required." });
  }

  const students = readStudents();
  const newStudent = {
    id: students.length ? Math.max(...students.map(student => student.id)) + 1 : 1,
    name
  };

  students.push(newStudent);
  saveStudents(students);

  res.status(201).json({
    success: true,
    message: "Student added successfully.",
    student: newStudent
  });
});

app.listen(PORT, () => {
  console.log(`Student Directory is running at http://localhost:${PORT}`);
});
