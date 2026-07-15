import React from "react";
import { useNavigate } from "react-router-dom";
import "./EmployeeNav.css";

const EmployeeNav = () => {
  const navigate = useNavigate();

  const logOut = () => {
    // Optional: Clear token before logout
    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Rejuvine Souls</h2>
      </div>

      <ul className="nav-links">
        <li onClick={() => navigate("/sj/homepage")}>Home</li>
        <li onClick={() => navigate("/sj/profile")}>Profile</li>
        <li>
          <button className="logout-btn" onClick={logOut}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default EmployeeNav;