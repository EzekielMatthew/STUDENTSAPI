const express = require("express");
const app = express();

app.use(express.json()); // middleware to parse JSON request bodies

// in memory database
let students = [];

// 1. ADD A NEW STUDENT
app.post("/students", (req, res) => {
  const { name, age, course, email } = req.body;

  const newStudent = {
    id: Date.now(),
    name,
    age,
    course,
    email
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// 2. GET ALL STUDENTS
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// 3. GET ONE STUDENT BY ID
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json(student);
});

// 4. UPDATE A STUDENT
app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, age, course, email } = req.body;

  if (name) student.name = name;
  if (age) student.age = age;
  if (course) student.course = course;
  if (email) student.email = email;

  res.status(200).json(student);
});

// 5. DELETE A STUDENT
app.delete("/students/:id", (req, res) => {
  const studentExists = students.find(s => s.id === parseInt(req.params.id));

  if (!studentExists) {
    return res.status(404).json({ message: "Student not found" });
  }

  students = students.filter(s => s.id !== parseInt(req.params.id));
  res.status(200).json({ message: "Student deleted successfully" });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});