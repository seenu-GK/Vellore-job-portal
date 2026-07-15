import React, { useState } from "react";
import {
  FaBuilding,
  FaUserTie,
  FaEnvelope,
  FaPhoneAlt,
  FaGlobe,
  FaMapMarkerAlt,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa";
import JsNav from "../employee/JsNav.jsx";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const EmployerRegister = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    mobile: "",
    website: "",
    password: "",
    confirmPassword: "",
    category:"recruiter"
  });
  const navigate=useNavigate();
  const [errors, setErrors] = useState({});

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

    if (formData.companyName.trim().length < 3) {
      error.companyName = "Company name must be at least 3 characters.";
    }

   
    if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
        formData.email
      )
    ) {
      error.email = "Invalid Email";
    }

    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      error.mobile = "Mobile must contain 10 digits";
    }

    if (
      formData.website &&
      !/^https?:\/\/.+/.test(formData.website)
    ) {
      error.website = "Website should start with http:// or https://";
    }

   

    if (formData.password.length < 8) {
      error.password = "Password must be at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      error.confirmPassword = "Passwords do not match";
    }

    setErrors(error);

    return Object.keys(error).length === 0;
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    if (validate()) {
      try{
        const response=await axios.post('http://localhost:3000/api/auth/recruiter/registration',formData)
        alert(response.data.message);
        navigate('/recruiter/login')
      console.log(formData);
      }catch(err){
        console.log(err.response.data.message)
      }
      
    }
  };

  const styles = {
    container: {
      display: "flex",
      minHeight: "100vh",
      flexWrap: "wrap",
      background: "#f5f7fb",
    },

    left: {
      flex: 1,
      minWidth: "350px",
      background: "linear-gradient(135deg,#0f172a,#2563eb)",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "60px",
    },

    right: {
      flex: 1,
      minWidth: "350px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px",
    },

    form: {
      width: "100%",
      maxWidth: "500px",
      background: "#fff",
      padding: "35px",
      borderRadius: "15px",
      boxShadow: "0 10px 30px rgba(0,0,0,.15)",
    },

    heading: {
      textAlign: "center",
      color: "#1E3A8A",
      marginBottom: "25px",
    },

    inputBox: {
      position: "relative",
      marginBottom: "18px",
    },

    icon: {
      position: "absolute",
      left: "15px",
      top: "15px",
      color: "#666",
    },

    input: {
      width: "100%",
      padding: "14px 14px 14px 45px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "15px",
      outline: "none",
      boxSizing: "border-box",
    },

    textarea: {
      width: "100%",
      minHeight: "90px",
      padding: "14px 14px 14px 45px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      resize: "none",
      fontSize: "15px",
      boxSizing: "border-box",
    },

    error: {
      color: "red",
      fontSize: "13px",
      marginTop: "5px",
    },

    button: {
      width: "100%",
      padding: "15px",
      background: "#2563EB",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "18px",
    },
  };
    return (
      <>
      <JsNav/>
    <div style={styles.container}>

      {/* Left Side */}

      <div style={styles.left}>

        <h1
          style={{
            fontSize: "45px",
            marginBottom: "20px",
          }}
        >
          Rejuvine Jobs
        </h1>

        <h2 style={{ marginBottom: "20px" }}>
          Hire the Best Talent Faster
        </h2>

        <p
          style={{
            lineHeight: "30px",
            fontSize: "18px",
          }}
        >
          Join thousands of companies hiring skilled professionals
          through Rejuvine Jobs. Register your company, post jobs,
          manage applications and recruit top talent effortlessly.
        </p>

        <div
          style={{
            marginTop: "40px",
            fontSize: "18px",
            lineHeight: "45px",
          }}
        >
          <p>✔ Unlimited Job Posting</p>

          <p>✔ Verified Candidate Profiles</p>

          <p>✔ Easy Recruitment Process</p>

          <p>✔ Company Dashboard</p>

          <p>✔ Secure Employer Account</p>

          <p>✔ 24 × 7 Support</p>
        </div>


      </div>

      {/* Right Side */}

      <div style={styles.right}>

        <form style={styles.form} onSubmit={handleSubmit}>

          <h2 style={styles.heading}>
            Employer Registration
          </h2>

          {/* Company Name */}

          <div style={styles.inputBox}>
            <FaBuilding style={styles.icon} />

            <input
              style={styles.input}
              type="text"
              placeholder="Company Name"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
            />

            <div style={styles.error}>
              {errors.companyName}
            </div>

          </div>



      

          {/* Email */}

          <div style={styles.inputBox}>
            <FaEnvelope style={styles.icon} />

            <input
              style={styles.input}
              type="email"
              placeholder="Company Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />

            <div style={styles.error}>
              {errors.email}
            </div>

          </div>

          {/* Mobile */}

          <div style={styles.inputBox}>
            <FaPhoneAlt style={styles.icon} />

            <input
              style={styles.input}
              type="text"
              placeholder="Mobile Number"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
            />

            <div style={styles.error}>
              {errors.mobile}
            </div>

          </div>
                    {/* Website */}

          <div style={styles.inputBox}>
            <FaGlobe style={styles.icon} />

            <input
              style={styles.input}
              type="text"
              placeholder="https://company.com"
              name="website"
              value={formData.website}
              onChange={handleChange}
            />

            <div style={styles.error}>
              {errors.website}
            </div>
          </div>


          {/* Password */}

          <div style={styles.inputBox}>
            <FaLock style={styles.icon} />

            <input
              style={styles.input}
              type="password"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />

            <div style={styles.error}>
              {errors.password}
            </div>
          </div>

          {/* Confirm Password */}

          <div style={styles.inputBox}>
            <FaCheckCircle style={styles.icon} />

            <input
              style={styles.input}
              type="password"
              placeholder="Confirm Password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
            />

            <div style={styles.error}>
              {errors.confirmPassword}
            </div>
          </div>

          <button type="submit" style={styles.button}>
            Register Company
          </button>

        </form>

      </div>

    </div>
    </>
  );
};

export default EmployerRegister;