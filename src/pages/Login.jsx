import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Login Successful");

        console.log(data);

        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        if (data.user.role === "EMPLOYER") {
          navigate("/employer");
        } else {
          navigate("/employee");
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  return (
    <div className="login-container">
      <div className="right-section">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />
          </div>

          <div className="options">
            <label>
              <input type="checkbox" />
              Remember Me
            </label>

            <a href="/">Forgot Password?</a>
          </div>

          <button
            type="submit"
            className="login-btn"
          >
            Login
          </button>

          <div className="social-login">
            <button
              type="button"
              className="google-btn"
            >
              Login with Google
            </button>
          </div>

          <p className="register-text">
            Don’t have an account?
            <span>
              {" "}
              <Link to="/registration">
                Register
              </Link>
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;