import React, { useState } from "react";
import JsNav from "./JsNav";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa";
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";

const Registration = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmpassword: "",
    category: "sj",
  });

  const navigate=useNavigate()
  const [errors, setErrors] = useState({});

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f4f7fc",
    },

    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px 20px",
    },

    form: {
      width: "100%",
      maxWidth: "450px",
      background: "#fff",
      padding: "35px",
      borderRadius: "12px",
      boxShadow: "0 8px 25px rgba(0,0,0,.15)",
    },

    heading: {
      textAlign: "center",
      marginBottom: "25px",
      color: "#1e3a8a",
    },

    inputBox: {
      position: "relative",
      marginBottom: "20px",
    },

    icon: {
      position: "absolute",
      top: "15px",
      left: "15px",
      color: "#666",
      fontSize: "18px",
    },

    input: {
      width: "100%",
      padding: "14px 14px 14px 45px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      outline: "none",
      fontSize: "16px",
      boxSizing: "border-box",
    },

    error: {
      color: "red",
      fontSize: "13px",
      marginTop: "5px",
    },

    button: {
      width: "100%",
      padding: "14px",
      border: "none",
      borderRadius: "8px",
      background: "#2563eb",
      color: "#fff",
      fontSize: "18px",
      cursor: "pointer",
      marginTop: "10px",
    },
  };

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
      error.password = "Password should be at least 6 characters";
    }

    if (formData.password !== formData.confirmpassword) {
      error.confirmpassword = "Passwords do not match";
    }

    setErrors(error);

    return Object.keys(error).length === 0;
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    if (validate()) {
      try{
        const response=await axios.post('http://localhost:3000/api/auth/employee/registration',formData)
        console.log(formData);
        alert(response.data.message)
        navigate('/login')
      }catch(err){
        alert(err.response.data.message)
      }
    }
  };

  return (
    <div style={styles.page}>
      <JsNav />

      <div style={styles.container}>
        <form style={styles.form} onSubmit={handleSubmit}>
          <h2 style={styles.heading}>Registration Form</h2>

          <div style={styles.inputBox}>
            <FaUser style={styles.icon} />
            <input
              type="text"
              placeholder="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChangeInput}
              style={styles.input}
            />
            <div style={styles.error}>{errors.name}</div>
          </div>

          <div style={styles.inputBox}>
            <FaEnvelope style={styles.icon} />
            <input
              type="email"
              placeholder="Email Address"
              name="email"
              value={formData.email}
              onChange={handleChangeInput}
              style={styles.input}
            />
            <div style={styles.error}>{errors.email}</div>
          </div>

          <div style={styles.inputBox}>
            <FaLock style={styles.icon} />
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleChangeInput}
              style={styles.input}
            />
            <div style={styles.error}>{errors.password}</div>
          </div>

          <div style={styles.inputBox}>
            <FaCheckCircle style={styles.icon} />
            <input
              type="password"
              placeholder="Confirm Password"
              name="confirmpassword"
              value={formData.confirmpassword}
              onChange={handleChangeInput}
              style={styles.input}
            />
            <div style={styles.error}>{errors.confirmpassword}</div>
          </div>

          <button style={styles.button}>Register</button>
        </form>
       
      </div>
    </div>
  );
};

export default Registration;