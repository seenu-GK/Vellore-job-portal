// Login.jsx
import React from "react";
import "./Login.css";
import {Link} from 'react-router-dom';

function Login() {
  return (
    <div className="login-container">
      

    
      
        <div className="right-section">
          <h2>Login</h2>

          <form>
            <div className="input-group">
              <label>Email</label>
              <input type="email" placeholder="Enter your email" />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input type="password" placeholder="Enter your password" />
            </div>

            <div className="options">
              <label>
                <input type="checkbox" /> Remember Me
              </label>

              <a href="/">Forgot Password?</a>
            </div>

            <button className="login-btn">Login</button>

            <div className="social-login">
              <button type="button" className="google-btn">
                Login with Google
              </button>
            </div>

            <p className="register-text">
              Don’t have an account? <span><Link to="/registration">Register</Link></span>
            </p>
          </form>
      </div>
    </div>
  );
}

export default Login;