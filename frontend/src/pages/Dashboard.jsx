import React from "react";
import Navbar from "../components/Navbar";
import CourseList from "../components/CourseList";

function Dashboard() {
  return (
    <div>
      <Navbar />
      <h1>Welcome to EduHub</h1>
      <CourseList />
    </div>
  );
}

export default Dashboard;
