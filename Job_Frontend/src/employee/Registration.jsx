import React, { useState, useEffect } from "react";
import "./Registartion.css";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import JsNav from "./JsNav";
// import RegisterBanner from "../assets/register-banner.png";

const Registration = () => {
  const navigate = useNavigate();

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 992);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth <= 992);
    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmpassword: "",
    category: "sj",
  });

  const [errors, setErrors] = useState({});

  const handleChangeInput = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validate = () => {
    let error = {};

    if (formData.name.trim().length < 3) {
      error.name = "Name must contain at least 3 characters";
    }

    const emailPattern =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailPattern.test(formData.email)) {
      error.email = "Enter a valid email";
    }

    if (formData.password.length < 6) {
      error.password =
        "Password should be at least 6 characters";
    }

    if (
      formData.password !== formData.confirmpassword
    ) {
      error.confirmpassword =
        "Passwords do not match";
    }

    setErrors(error);

    return Object.keys(error).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      try {
        const response = await axios.post(
          "http://localhost:3000/api/auth/employee/registration",
          formData
        );

        alert(response.data.message);

        navigate("/login");
      } catch (err) {
        alert(err.response.data.message);
      }
    }
  };

  return (
    <>
      <JsNav />

      <div className="registration-page">

        <div className="registration-left">

          <form
            className="registration-form"
            onSubmit={handleSubmit}
          >

            <h1 className="registration-title">
              Create Account
            </h1>

            <p className="registration-subtitle">
              Start applying for your dream job today.
            </p>

            <div className="input-group">

              <FaUser className="input-icon" />

              <input
                type="text"
                placeholder="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChangeInput}
              />

              <div className="error">
                {errors.name}
              </div>

            </div>

            <div className="input-group">

              <FaEnvelope className="input-icon" />

              <input
                type="email"
                placeholder="Email Address"
                name="email"
                value={formData.email}
                onChange={handleChangeInput}
              />

              <div className="error">
                {errors.email}
              </div>

            </div>            <div className="input-group">

              <FaLock className="input-icon" />

              <input
                type="password"
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleChangeInput}
              />

              <div className="error">
                {errors.password}
              </div>

            </div>

            <div className="input-group">

              <FaCheckCircle className="input-icon" />

              <input
                type="password"
                placeholder="Confirm Password"
                name="confirmpassword"
                value={formData.confirmpassword}
                onChange={handleChangeInput}
              />

              <div className="error">
                {errors.confirmpassword}
              </div>

            </div>

            <button
              type="submit"
              className="register-btn"
            >
              Create Account
            </button>

            <div className="login-text">
              Already have an account?{" "}
              <Link to="/login">
                Login
              </Link>
            </div>

          </form>

        </div>

        {!isMobile && (

          <div className="registration-right">

            <img
               src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80"
              alt="Registration"
            />

          </div>

        )}

      </div>

    </>
  );
};

export default Registration;