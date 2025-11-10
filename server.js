const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Temporary in-memory data (disappears when server restarts)
let students = [];

// ✅ POST /api/students - Add a new student
app.post('/api/students', (req, res) => {
  const { name, age, course, year, status } = req.body;

  // Validation
  if (!name || !course || !year) {
    return res.status(400).json({ error: 'Name, course, and year are required.' });
  }
  if (typeof age !== 'number' || age <= 0) {
    return res.status(400).json({ error: 'Age must be a number greater than 0.' });
  }

  // Create new student
  const newStudent = {
    id: Date.now(),
    name,
    age,
    course,
    year,
    status: status || 'active'
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// ✅ GET /api/students - Return all students
app.get('/api/students', (req, res) => {
  res.json(students);
});

// ✅ Server setup
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
