import React, { useState } from "react";
import "../styles/Register.css";
import illustration from "../assets/signup-illustration.svg";

export default function Register() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.agree)
      return setError("You must agree to the terms and conditions.");
    if (form.password !== form.confirmPassword)
      return setError("Passwords do not match.");

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          password: form.password,
          agreedToTerms: form.agree,
        }),
      });

      const data = await res.json();

      if (!res.ok) return setError(data.error || "Registration failed");
      setSuccess("Account created successfully! You can now log in.");
      setForm({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        agree: false,
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-content">
        <div className="signup-illustration">
          <img src={illustration} alt="Signup Illustration" />
        </div>
        <div className="signup-form">
          <h1>Join the Future of User Experience</h1>
          <p>Start capturing and analyzing sessions effortlessly.</p>

          <form onSubmit={handleSubmit} className="form_style">
            <label>
              Full Name
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Confirm Password
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </label>

            <label className="checkbox-label">
              <input
                type="checkbox"
                name="agree"
                checked={form.agree}
                onChange={handleChange}
              />
              I agree to the <a href="#">terms and conditions</a>
            </label>

            {error && <p className="error-message">{error}</p>}
            {success && <p className="success-message">{success}</p>}

            <button type="submit" className="cta-button">
              Create Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
