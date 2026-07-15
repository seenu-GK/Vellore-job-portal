import React, { useState } from "react";
import JsNav from "../employee/JsNav.jsx";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const EmployerLogin = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/recruiter/login",
        formData
      );

      if (response.data.success) {
        alert(response.data.user.companyName)
        localStorage.setItem("token", response.data.token);
        navigate("/recruiter/homepage");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
      <JsNav />

      <div
        style={{
          minHeight: "100vh",
          background: "#f5f7fa",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "420px",
            background: "#fff",
            borderRadius: "12px",
            padding: "35px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
            border: "1px solid #ddd",
          }}
        >
          <h1
            style={{
              textAlign: "center",
              color: "#0d47a1",
              marginBottom: "10px",
            }}
          >
            Rejuvine Souls
          </h1>

          <p
            style={{
              textAlign: "center",
              color: "#666",
              marginBottom: "25px",
            }}
          >
            Employer Login
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "18px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                }}
              >
                Company Name
              </label>

              <input
                type="text"
                name="companyName"
                placeholder="Enter company name"
                value={formData.companyName}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: errors.companyName ? "1px solid red" : "1px solid #ccc",
                  borderRadius: "6px",
                  outline: "none",
                }}
              />

              {errors.companyName && (
                <p style={{ color: "red", fontSize: "13px", marginTop: "5px" }}>
                  {errors.companyName}
                </p>
              )}
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                }}
              >
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: errors.email ? "1px solid red" : "1px solid #ccc",
                  borderRadius: "6px",
                }}
              />

              {errors.email && (
                <p style={{ color: "red", fontSize: "13px", marginTop: "5px" }}>
                  {errors.email}
                </p>
              )}
            </div>

            <div style={{ marginBottom: "25px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                }}
              >
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: errors.password ? "1px solid red" : "1px solid #ccc",
                  borderRadius: "6px",
                }}
              />

              {errors.password && (
                <p style={{ color: "red", fontSize: "13px", marginTop: "5px" }}>
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "13px",
                background: "#0d47a1",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default EmployerLogin;