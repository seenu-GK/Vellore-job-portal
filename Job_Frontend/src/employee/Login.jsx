import React, { useState, useEffect } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import JsNav from "./JsNav";

const Login = () => {
  const navigate = useNavigate();

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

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

    const emailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(formData.email)) {
      error.email = "Enter valid email";
    }

    if (formData.password.trim() === "") {
      error.password = "Password is required";
    }

    setErrors(error);

    return Object.keys(error).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      try {
        const response = await axios.post(
          "http://localhost:3000/api/auth/sj",
          formData
        );

        if (response.data.success) {
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("id", response.data.user._id);

          const category = response.data.user.category;

          navigate(`/${category}/homepage`);
        }
      } catch (err) {
        alert(err.response.data.message);
      }
    }
  };

  const styles = {
    page: {
      minHeight: "calc(100vh - 70px)",
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      background: "#f5f5f5",
    },

    left: {
      flex: 1,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px",
      background: "#ffffff",
    },

    right: {
      flex: 1.2,
      display: isMobile ? "none" : "block",
      backgroundImage:
        "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      
    },

    form: {
      width: "100%",
      maxWidth: "420px",
    },

    title: {
      fontSize: "38px",
      fontWeight: "700",
      color: "#111",
      marginBottom: "10px",
    },

    subtitle: {
      color: "#777",
      marginBottom: "35px",
      fontSize: "15px",
    },

    inputBox: {
      position: "relative",
      marginBottom: "22px",
    },

    icon: {
      position: "absolute",
      top: "17px",
      left: "16px",
      color: "#666",
    },

    input: {
      width: "100%",
      padding: "15px 15px 15px 48px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      outline: "none",
      fontSize: "15px",
      boxSizing: "border-box",
    },

    error: {
      color: "red",
      fontSize: "13px",
      marginTop: "6px",
    },

    button: {
      width: "100%",
      padding: "15px",
      background: "#111",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "600",
      marginTop: "10px",
    },

    register: {
      textAlign: "center",
      marginTop: "25px",
      color: "#666",
    },

    registerLink: {
      color: "#111",
      fontWeight: "600",
      cursor: "pointer",
      marginLeft: "5px",
    },
  };

  return (
    <>
      <JsNav />

      <div style={styles.page}>

        <div style={styles.left}>

          <form style={styles.form} onSubmit={handleSubmit}>

            <h1 style={styles.title}>
              Welcome Back
            </h1>

            <p style={styles.subtitle}>
              Login to continue your job search
            </p>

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

            <div style={styles.register}>
              Don't have an account?
              <span
                style={styles.registerLink}
                onClick={() => navigate("/registration")}
              >
                Register
              </span>
            </div>

          </form>

        </div>

        {/* Right Side Image */}

        <div style={styles.right}></div>

      </div>

    </>
  );
};

export default Login;