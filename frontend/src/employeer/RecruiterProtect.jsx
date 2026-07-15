import React from "react";
import { Navigate } from "react-router-dom";

const RecruiterProtect = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/recruiter/login" replace />;
  }

  return children;
};

export default RecruiterProtect;