import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import './Authentication.css';
function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });

  const handleRegister = async () => {
    try {
      await api.post("/register", form);
      alert("Registered successfully!");
      navigate("/login");
    } catch (err) {
      console.log(err.response.data);
      alert("Registration failed");
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
      <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
      <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />

      <select value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
        <option value="student">Student</option>
        <option value="instructor">Instructor</option>
        <option value="admin">Admin</option>
      </select>

      <button onClick={handleRegister}>Register</button>
      <p>Already have an account? <Link to="/">Login</Link></p>
    </div>
  );
}

export default Register;
