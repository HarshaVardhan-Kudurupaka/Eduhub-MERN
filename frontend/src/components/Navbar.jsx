import React from "react";
import { Link, useNavigate } from "react-router-dom";
import jwt_decode from "jwt-decode";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = token ? jwt_decode(token).role : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={{ display: "flex", gap: "20px", padding: "15px", backgroundColor: "#1e40af", color: "white" }}>
      {token ? (
        <>
          {role === "admin" && <Link style={{ color: "white" }} to="/admin">Admin Panel</Link>}
          <Link style={{ color: "white" }} to="/dashboard">Dashboard</Link>
          <Link style={{ color: "white" }} to="/profile">Profile</Link>
          <button onClick={handleLogout} style={{ backgroundColor: "#ef4444", color: "white" }}>Logout</button>
        </>
      ) : (
        <>
          <Link style={{ color: "white" }} to="/login">Login</Link>
          <Link style={{ color: "white" }} to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
