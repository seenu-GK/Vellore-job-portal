import React from "react";
import { useNavigate } from "react-router-dom";

const NavEmployer = () => {
  const navigate = useNavigate();

  const logOut = () => {
    localStorage.removeItem("token");
    navigate("/recruiter/login");
  };

  return (
    <nav
      style={{
        background: "#0d47a1",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <h2
        style={{
          margin: 0,
          cursor: "pointer",
          fontSize: "28px",
          fontWeight: "700",
        }}
        onClick={() => navigate("/recruiter/homepage")}
      >
        Rejuvine Jobs
      </h2>

      {/* Menu */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "30px",
        }}
      >
        <span
          style={{ cursor: "pointer", fontSize: "17px" }}
          onClick={() => navigate("/recruiter/homepage")}
        >
          Home
        </span>

        <span
          style={{ cursor: "pointer", fontSize: "17px" }}
          onClick={() => navigate("/recruiter/myjobs")}
        >
          My Jobs
        </span>

        <span
          style={{ cursor: "pointer", fontSize: "17px" }}
          onClick={() => navigate("/recruiter/profile")}
        >
          Profile
        </span>

        <button
          onClick={logOut}
          style={{
            background: "#000",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "15px",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default NavEmployer;