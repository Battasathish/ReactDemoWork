import React, { useState } from "react";
import "./Login.css";  // Importing CSS
import { Link } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Both fields are required!");
      return;
    }

    // Dummy login check
    if (username === "admin" && password === "1234") {
      alert("✅ Login Successful!");
      setError("");
    } else {
      setError(" Invalid Username or Password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="company-logo">Sure <span id='small'>Man</span></h1>
        <h2 className="login-title">Login</h2>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
          <div id="signuplink">"Don't have a account?"   <Link to="/signup" class="bluelink">Sign up now</Link></div>
        </form>
      </div>
    </div>
  );
}
