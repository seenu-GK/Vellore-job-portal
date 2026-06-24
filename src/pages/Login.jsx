import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../pages/Login.css";
import joblogo from '../assets/newjob.png'
function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showRegisterMenu, setShowRegisterMenu] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegisterClick = (userType) => {
    setShowRegisterMenu(false);

    if (userType === "Employee") {
      navigate("/registration");
    } else {
      navigate("/recruitform");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    // Validation
    if (!email.trim()) {
      alert("Email is required");
      return;
    }

    if (!password.trim()) {
      alert("Password is required");
      return;
    }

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
    <div className="login-page-wrapper">
      <div className="login-container">

        {/* Left Side */}
        <div className="left-panel">
          <h2 className="panel-title">
            New to Rejuvine Jobs?
          </h2>

          <ul className="benefits-list">
            <li>
              ✓ One click apply using your profile
            </li>
            <li>
              ✓ Get relevant job recommendations
            </li>
            <li>
              ✓ Showcase profile to top companies
            </li>
            <li>
              ✓ Track application status easily
            </li>
          </ul>

          <div className="register-action-container">
            <button
              className="register-btn"
              onClick={() =>
                setShowRegisterMenu(
                  !showRegisterMenu
                )
              }
            >
              Register for Free
            </button>

            {showRegisterMenu && (
              <div className="register-dropdown">
                <div
                  className="register-option"
                  onClick={() =>
                    handleRegisterClick(
                      "Employee"
                    )
                  }
                >
                  <h4>Job Seeker</h4>
                  <p>I want to find a job</p>
                </div>

                <div
                  className="register-option"
                  onClick={() =>
                    handleRegisterClick(
                      "Employer"
                    )
                  }
                >
                  <h4>Employer / Recruiter</h4>
                  <p>
                    I want to hire candidates
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="illustration-container">
            <img src={joblogo} width={100} style={{marginTop:"-80px",marginLeft:"180px"}}/>
          </div>
        </div>

        {/* Right Side Login */}
        <div className="right-panel">
          <h2 className="panel-title">Login</h2>

          <form
            className="login-form"
            onSubmit={handleLogin}
          >
            <div className="input-group">
              <label>Email</label>

              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>

              <div className="password-input-wrapper">
                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) =>
                    setPassword(
                      e.target.value
                    )
                  }
                  required
                />

                <span
                  className="show-hide-btn"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword
                    ? "Hide"
                    : "Show"}
                </span>
              </div>
            </div>

            <div className="forgot-password">
              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="login-btn"
            >
              Login
            </button>

            <div className="divider">
              <span>Or</span>
            </div>

            <button
              type="button"
              className="google-signin-btn"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="google-icon"
              />
              Sign in with Google
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Login;