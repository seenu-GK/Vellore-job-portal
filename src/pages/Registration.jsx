import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm Password is required";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.mobile) {
      newErrors.mobile = "Mobile Number is required";
    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          userType: "employee",
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration Successful!");
        setFormData({
          fullName: "",
          email: "",
          password: "",
          confirmPassword: "",
          mobile: "",
        });
        console.log(data);
        navigate('/'); // Redirect to login after successful registration
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  return (
    <div className="employee-page-wrapper">
      <div className="employee-container">
        
        {/* Left Panel - Branding & Info */}
        <div className="employee-left-panel">
          <div className="employee-brand-logo">HireSphere</div>
          <h2 className="employee-panel-title">Build Your Career With Us</h2>
          
          <ul className="employee-benefits-list">
            <li>
              <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Join thousands of job seekers.
            </li>
            <li>
              <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Find your dream job easily.
            </li>
            <li>
              <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Get relevant job recommendations.
            </li>
          </ul>

          <div className="illustration-container">
            <div className="illustration-placeholder">
               {/* <img src="https://via.placeholder.com/300x150/e0eaf5/4a90e2?text=Join+HireSphere" alt="Career Illustration" /> */}
            </div>
          </div>
        </div>

        {/* Right Panel - Registration Form */}
        <div className="employee-right-panel">
          <h2 className="employee-form-title">Create Employee Account</h2>

          <form className="employee-form" onSubmit={handleSubmit}>
            
            <div className="employee-input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
              {errors.fullName && <span className="employee-error">{errors.fullName}</span>}
            </div>

            <div className="employee-input-group">
              <label>Email ID</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
              {errors.email && <span className="employee-error">{errors.email}</span>}
            </div>

            <div className="employee-input-group">
              <label>Password</label>
              <div className="employee-password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                />
                <span className="icon-toggle" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              {errors.password && <span className="employee-error">{errors.password}</span>}
            </div>

            <div className="employee-input-group">
              <label>Confirm Password</label>
              <div className="employee-password-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                />
                <span className="icon-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              {errors.confirmPassword && <span className="employee-error">{errors.confirmPassword}</span>}
            </div>

            <div className="employee-input-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter mobile number"
              />
              {errors.mobile && <span className="employee-error">{errors.mobile}</span>}
            </div>

            <button type="submit" className="employee-submit-btn">
              Create Account
            </button>

            <p className="employee-login-text">
              Already have an account? <Link to="/">Login here</Link>
            </p>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Register;