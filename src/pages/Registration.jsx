import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Register.css";

function Register() {
  const [userType, setUserType] = useState("employee");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: "",
    companyName: "",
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
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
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

    if (
      userType === "employer" &&
      !formData.companyName.trim()
    ) {
      newErrors.companyName = "Company Name is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const response = await fetch(
        "http://localhost:5000/api/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            userType,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Registration Successful!");

        setFormData({
          fullName: "",
          email: "",
          password: "",
          confirmPassword: "",
          mobile: "",
          companyName: "",
        });

        console.log(data);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">

        {/* Toggle User */}
        <div className="switch-user">
          {userType === "employee" ? (
            <button
              type="button"
              onClick={() => setUserType("employer")}
            >
              Employer
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setUserType("employee")}
            >
              Employee
            </button>
          )}
        </div>

        {/* Left Section */}
        <div className="left-section">
          <div className="logo">HireSphere</div>

          <h1>
            {userType === "employee"
              ? "Build Your Career With Us"
              : "Hire The Best Talent"}
          </h1>

          <p>
            {userType === "employee"
              ? "Join thousands of job seekers and find your dream job."
              : "Post jobs and connect with top candidates."}
          </p>
        </div>

        {/* Right Section */}
        <div className="right-section">
          <h2>
            Create {userType === "employee"
              ? "Employee"
              : "Employer"} Account
          </h2>

          <form onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder={
                  userType === "employee"
                    ? "Enter your full name"
                    : "Enter company contact person"
                }
              />
              {errors.fullName && (
                <small className="error">
                  {errors.fullName}
                </small>
              )}
            </div>

            {/* Email */}
            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
              {errors.email && (
                <small className="error">
                  {errors.email}
                </small>
              )}
            </div>

            {/* Password */}
            <div className="input-group">
              <label>Password</label>

              <div className="password-box">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                />

                <span
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </span>
              </div>

              {errors.password && (
                <small className="error">
                  {errors.password}
                </small>
              )}
            </div>

            {/* Confirm Password */}
            <div className="input-group">
              <label>Confirm Password</label>

              <div className="password-box">
                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                />

                <span
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >
                  {showConfirmPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </span>
              </div>

              {errors.confirmPassword && (
                <small className="error">
                  {errors.confirmPassword}
                </small>
              )}
            </div>

            {/* Mobile */}
            <div className="input-group">
              <label>Mobile Number</label>

              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter mobile number"
              />

              {errors.mobile && (
                <small className="error">
                  {errors.mobile}
                </small>
              )}
            </div>

            {/* Company Name */}
            {userType === "employer" && (
              <div className="input-group">
                <label>Company Name</label>

                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Enter company name"
                />

                {errors.companyName && (
                  <small className="error">
                    {errors.companyName}
                  </small>
                )}
              </div>
            )}

            {/* Remember Me */}
            <div className="checkbox-group">
              <input type="checkbox" />
              <label>Remember Me</label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="register-btn"
            >
              Create Account
            </button>

            <p className="login-text">
              Already have an account?
              <Link to="/"> Login</Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;