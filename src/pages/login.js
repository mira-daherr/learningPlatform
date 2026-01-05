import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
function Login({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/login", form);
      const { token, user } = res.data;

      localStorage.setItem("authToken", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("userId", user.id);

      if (onLogin) onLogin();

      if (user.role === "admin") navigate("/admin");
      else if (user.role === "instructor") navigate("/instructor");
      else navigate("/HomeStudent");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="email" placeholder="Email" required
          value={form.email} onChange={e => setForm({...form, email: e.target.value})} 
        />
        <input 
          type="password" placeholder="Password" required
          value={form.password} onChange={e => setForm({...form, password: e.target.value})} 
        />
        <button type="submit" disabled={loading}>{loading ? "Loading..." : "Login"}</button>
      </form>
    </div>
  );
}

export default Login;
