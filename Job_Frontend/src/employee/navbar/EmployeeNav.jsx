import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EmployeeNav.css";

const EmployeeNav = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const logOut = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleSearch = () => {
    console.log(search);
    // Add your search logic here
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Rejuvine Souls</h2>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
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