import React, { useState } from "react";
import "./Signup.css";

export default function Signup() {
  const [formData, setFormData] = useState({
    FullName: "",
    UserName: "",
    email: "",
    password: "",
    confirmPassword: "",
    MobileNo: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const patterns = {
    UserName: /^[a-zA-Z0-9_]{4,15}$/,              // 4–15 chars, letters, numbers, _
    FullName: /^[a-zA-Z ]{3,30}$/,                 // only letters & spaces
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,           // basic email format
    MobileNo: /^[0-9]{10}$/,                       // exactly 10 digits
    password: /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/ 
    // min 8 chars, at least 1 uppercase, 1 number, 1 special char
  };

  const validate = () => {
    let tempErrors = {};

    if (!patterns.UserName.test(formData.UserName))
      tempErrors.UserName = "Username must be 4-15 characters (letters, numbers, _)";
    if (!patterns.FullName.test(formData.FullName))
      tempErrors.FullName = "Full name should only contain letters and spaces (3–30 chars)";
    if (!patterns.email.test(formData.email))
      tempErrors.email = "Invalid email address";
    if (!patterns.MobileNo.test(formData.MobileNo))
      tempErrors.MobileNo = "Mobile number must be 10 digits";
    if (!patterns.password.test(formData.password))
      tempErrors.password = "Password must be at least 8 characters, include uppercase, number & special char";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // required field check
    for (let key in formData) {
      if (!formData[key]) {
        setErrors({ general: "⚠️ All fields are required" });
        setSuccess("");
        return;
      }
    }

    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: "❌ Passwords do not match" });
      setSuccess("");
      return;
    }

    if (validate()) {
      setSuccess("✅ Registered Successfully!");
      setErrors({});
      console.log("User Registered:", formData);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h1 className="company-logo">
          Sure <span id="small">Man</span>
        </h1>
        <h2 className="signup-title">Signup Form</h2>

        {errors.general && <p className="error">{errors.general}</p>}
        {success && <p className="success">{success}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="FullName"
              value={formData.FullName}
              onChange={handleChange}
              placeholder="Enter your Full Name"
            />
            {errors.FullName && <p className="error">{errors.FullName}</p>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label>User Name</label>
            <input
              type="text"
              name="UserName"
              value={formData.UserName}
              onChange={handleChange}
              placeholder="Create User Name"
            />
            {errors.UserName && <p className="error">{errors.UserName}</p>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
            {errors.password && <p className="error">{errors.password}</p>}
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter password"
            />
            {errors.confirmPassword && (
              <p className="error">{errors.confirmPassword}</p>
            )}
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="MobileNo"
              value={formData.MobileNo}
              onChange={handleChange}
              placeholder="Enter 10-digit mobile"
              maxLength="10"
            />
            {errors.MobileNo && <p className="error">{errors.MobileNo}</p>}
          </div>

          <button type="submit" className="signup-btn">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
