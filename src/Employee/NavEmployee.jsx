import React from "react";
import { Link } from "react-router-dom";
import { FaBookmark, FaUserCircle } from "react-icons/fa";
import "./NavEmployee.css";
import logo from '../assets/nb.png'

function NavEmployee() {
  return (
    <nav className="employee-navbar">
      <div className="logo">
        <Link to="/employee"><img src={logo}/></Link>
      </div>

      <div className="nav-links">
        <Link to="/employee/saved">
          <FaBookmark className="nav-icon" />
          Saved Jobs
        </Link>

        <Link to="/profile">
          <FaUserCircle className="nav-icon" />
          Profile
        </Link>
      </div>
    </nav>
  );
}

export default NavEmployee;