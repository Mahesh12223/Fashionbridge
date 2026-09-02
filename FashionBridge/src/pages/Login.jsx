import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import axios from "axios";

import { useAuth } from "../context/AuthContext";

import "../styles/Auth.css";

function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.get(
        `http://localhost:5000/users?email=${email}&password=${password}`,
      );

      if (response.data.length === 0) {
        alert("Invalid email or password.");
        return;
      }

      login(response.data[0]);

      navigate("/");
    } catch (error) {
      console.error(error);

      alert("Login failed.");
    }
  };

  return (
    <div className="auth-page">
      <form onSubmit={handleSubmit}>
        <h1>Login</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button>Login</button>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
