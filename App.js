import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const API = "http://localhost:5000";

  const [page, setPage] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");

  const loadEmployees = () => {
    fetch(`${API}/students`)
      .then(res => res.json())
      .then(data => setEmployees(data));
  };

  useEffect(() => {
    if (page === "home") loadEmployees();
  }, [page]);

  const signup = () => {
    fetch(`${API}/signup`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => alert(data.message));
  };

  const login = () => {
    fetch(`${API}/login`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) setPage("home");
      else alert("Wrong credentials ❌");
    });
  };

  const logout = () => {
    setPage("login");
  };

  const addEmployee = () => {
    if (!name || !role) return alert("Fill all fields");

    fetch(`${API}/students`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ name, role })
    }).then(() => {
      setName("");
      setRole("");
      loadEmployees();
    });
  };

  const deleteEmployee = (id) => {
    fetch(`${API}/students/${id}`, { method: "DELETE" })
      .then(loadEmployees);
  };

  const editEmployee = (id) => {
    setName(employees[id].name);
    setRole(employees[id].role);
    setEditIndex(id);
  };

  const updateEmployee = () => {
    fetch(`${API}/students/${editIndex}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ name, role })
    }).then(() => {
      setName("");
      setRole("");
      setEditIndex(null);
      loadEmployees();
    });
  };

  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  // LOGIN UI
  if (page === "login") {
    return (
      <div className="container">
        <h2>🔐 Login</h2>
        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <br /><br />
        <button onClick={login}>Login</button>
        <button onClick={() => setPage("signup")}>Signup</button>
      </div>
    );
  }

  // SIGNUP UI
  if (page === "signup") {
    return (
      <div className="container">
        <h2>📝 Signup</h2>
        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <br /><br />
        <button onClick={signup}>Create Account</button>
        <button onClick={() => setPage("login")}>Back</button>
      </div>
    );
  }

  // HOME UI
  return (
    <div className="container">
      <h1>👨‍💼 Employee Manager</h1>
      <h3>Welcome {username} 👋</h3>

      <button onClick={logout}>🚪 Logout</button>

      <br /><br />

      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Role" value={role} onChange={e => setRole(e.target.value)} />

      {editIndex === null ? (
        <button onClick={addEmployee}>Add</button>
      ) : (
        <button onClick={updateEmployee}>Update</button>
      )}

      <br /><br />

      <input
        placeholder="🔍 Search employee..."
        onChange={e => setSearch(e.target.value)}
      />

      <div className="list">
        {filtered.map((emp, i) => (
          <div className="card" key={i}>
            <h3>{emp.name}</h3>
            <p>{emp.role}</p>
            <button onClick={() => editEmployee(i)}>✏️</button>
            <button onClick={() => deleteEmployee(i)}>❌</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
