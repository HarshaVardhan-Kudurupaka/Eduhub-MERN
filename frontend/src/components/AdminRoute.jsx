import React from "react";
import { Navigate } from "react-router-dom";
import jwt_decode from "jwt-decode";

function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;

  const role = jwt_decode(token).role;
  if (role !== "admin") return <Navigate to="/dashboard" replace />;

  return children;
}

export default AdminRoute;