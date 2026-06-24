import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Employer/RecruitForm.css";

const RecruitForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    fullName: "",
    email: "",
    mobile: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const {
      companyName,
      fullName,
      email,
      mobile,
      password,
    } = formData;

    // Validation
    if (
      !companyName ||
      !fullName ||
      !email ||
      !mobile ||
      !password
    ) {
      alert("Please fill all fields");
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email");
      return;
    }

    const mobileRegex = /^[0-9]{10}$/;

    if (!mobileRegex.test(mobile)) {
      alert("Mobile number must be 10 digits");
      return;
    }

    if (password.length < 6) {
      alert(
        "Password must be at least 6 characters"
      );
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:3000/recruit",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(
          data.message ||
            "Registration Successful"
        );

        setFormData({
          companyName: "",
          fullName: "",
          email: "",
          mobile: "",
          password: "",
        });

        navigate("/");
      } else {
        alert(
          data.message ||
            "Registration Failed"
        );
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  return (
    <div className="recruiter-wrapper">
      <div className="recruiter-container">
        <div className="recruiter-header">
          <h2 className="recruiter-title">
            Create Employer Account
          </h2>
          <p className="recruiter-subtitle">
            Hire the best talent for your
            company.
          </p>
        </div>

        <form
          className="recruiter-form"
          onSubmit={handleSubmit}
        >
          <div className="recruiter-input-group">
            <label>Company Name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="e.g. Tech Solutions Inc."
              required
            />
          </div>

          <div className="recruiter-input-group">
            <label>Your Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your official name"
              required
            />
          </div>

          <div className="recruiter-input-group">
            <label>Official Email ID</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@company.com"
              required
            />
          </div>

          <div className="recruiter-input-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter 10-digit mobile number"
              maxLength="10"
              required
            />
          </div>

          <div className="recruiter-input-group">
            <label>Create Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          <p className="recruiter-terms">
            By clicking Register, you agree
            to our{" "}
            <a href="#terms">
              Terms and Conditions
            </a>{" "}
            and{" "}
            <a href="#privacy">
              Privacy Policy
            </a>
            .
          </p>

          <button
            type="submit"
            className="recruiter-submit-btn"
          >
            Register as Employer
          </button>

          <div className="recruiter-back-link">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/")}
            >
              Login here
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecruitForm;