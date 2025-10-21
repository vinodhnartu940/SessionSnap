import React, { useState } from "react";
import "../styles/Login.css";
import loginImage from "../assets/login_img.svg";
import { useNavigate } from "react-router";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token); // Save JWT token
      navigate("/dashboard"); // Redirect on success
    } catch (err) {
      setError("Network error. Please try again.");
    }
  };

  return (
    <div className="login-container" role="main" aria-label="Login page">
      <div className="login-card" role="form" aria-labelledby="login-heading">
        <img
          className="illustration"
          src={loginImage}
          alt="Login illustration"
          aria-hidden="true"
          loading="lazy"
        />

        <form onSubmit={handleSubmit} className="login_form">
          <div>
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              required
              autoComplete="current-password"
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          {error && (
            <p className="error-msg" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-btn"
            aria-label="Log in to your account"
          >
            Log In
          </button>
        </form>

        <a href="#forgot" className="forgot-password" tabIndex={0}>
          Forgot Password?
        </a>

        <button
          className="signup-btn"
          onClick={() => navigate("/register")}
          aria-label="Sign up for a new account"
        >
          Don't have an account? Sign Up
        </button>
      </div>
    </div>
  );
}
