const express = require("express");
const cors = require("cors");

const app = express(); // ✅ yahi missing tha

app.use(cors());
app.use(express.json());

let users = [];
let students = [];

// signup
app.post("/signup", (req, res) => {
  const { username, password } = req.body;

  const exist = users.find(u => u.username === username);
  if (exist) return res.json({ message: "User already exists" });

  users.push({ username, password });
  res.json({ message: "Signup successful" });
});

// login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (user) res.json({ success: true });
  else res.json({ success: false });
});

// students
app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {
  students.push(req.body);
  res.json({ message: "Added" });
});

app.delete("/students/:id", (req, res) => {
  students.splice(req.params.id, 1);
  res.json({ message: "Deleted" });
});

app.put("/students/:id", (req, res) => {
  students[req.params.id] = req.body;
  res.json({ message: "Updated" });
});

app.listen(5000, () => {
  console.log("Server running 🚀");
});
