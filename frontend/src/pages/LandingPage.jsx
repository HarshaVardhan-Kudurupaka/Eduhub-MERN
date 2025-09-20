import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function LandingPage() {
  return (
    <div className="container landing">
      <Navbar />
      <h1>Welcome to EduHub</h1>
      <p>Please login or register to continue.</p>
      <div className="buttons">
        <Link to="/login"><button className="login">Login</button></Link>
        <Link to="/register"><button className="register">Register</button></Link>
      </div>
    </div>
  );
}

export default LandingPage;