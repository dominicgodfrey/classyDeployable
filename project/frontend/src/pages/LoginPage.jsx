import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  async function handleSubmit(e) {
    e.preventDefault();
    try { await login(form); navigate("/"); }
    catch (err) { setError(err.message); }
  }
  return (
    <form onSubmit={handleSubmit}>
      <h2>Log in</h2>
      {error && <p role="alert">{error}</p>}

      <label>
        Email
        <input
          type="email"
          value={form.email}
          onChange={set("email")}
        />
      </label>

      <label>
        Password
        <input
          type="password"
          value={form.password}
          onChange={set("password")}
        />
      </label>

      <button type="submit">Log in</button>

      <p>Need an account? <Link to="/register">Register</Link></p>
    </form>
  );
}
