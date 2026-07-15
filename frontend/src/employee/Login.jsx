import React, { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import JsNav from "./JsNav.jsx";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
const navigate=useNavigate()
  const [errors, setErrors] = useState({});

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f5f7fb",
      padding: "20px",
    },

    form: {
      width: "100%",
      maxWidth: "400px",
      background: "#fff",
      padding: "35px",
      borderRadius: "12px",
      boxShadow: "0 10px 25px rgba(0,0,0,.15)",
    },

    heading: {
      textAlign: "center",
      marginBottom: "30px",
      color: "#2563eb",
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
    },

    input: {
      width: "100%",
      padding: "14px 14px 14px 45px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "16px",
      outline: "none",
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
      fontSize: "17px",
      cursor: "pointer",
    },
  };

  const handleChange = (e) => {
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

    const emailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(formData.email)) {
      error.email = "Enter a valid email";
    }

    if (formData.password.trim() === "") {
      error.password = "Password is required";
    }

    setErrors(error);

    return Object.keys(error).length === 0;
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    if (validate()) {
      try{
        const response=await axios.post('http://localhost:3000/api/auth/sj',formData)
        if(response.data.success){
          // alert(response.data.message)
          localStorage.setItem('token',response.data.token)
          const category=response.data.user.category
          localStorage.setItem('id',response.data.user._id)
          console.log(response.data.user._id)
           navigate(`/${category}/homepage`)
        }
      }catch(err){
        alert(err.response.data.message)
        
      }
    }
  };

  return (
    <>
    <JsNav/>
  
    <div style={styles.page}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.heading}>Employee Login</h2>

        <div style={styles.inputBox}>
          <FaEnvelope style={styles.icon} />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
          />

          <div style={styles.error}>
            {errors.email}
          </div>
        </div>

        <div style={styles.inputBox}>
          <FaLock style={styles.icon} />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
          />

          <div style={styles.error}>
            {errors.password}
          </div>
        </div>

        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>
      
    </div>
      </>
  );
};

export default Login;