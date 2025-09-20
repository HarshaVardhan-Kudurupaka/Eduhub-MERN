import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import Navbar from "../components/Navbar";

function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    API.get(`/courses/${id}`)
      .then((res) => setCourse(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  const handleEnroll = async () => {
    try {
      await API.post(`/userRoutes/enroll/${id}`);
      alert("Enrolled successfully");
    } catch (err) {
      alert("Enrollment failed");
        console.log(err);
    }
  };

  if (!course) return <p>Loading...</p>;

  return (
    <div>
      <Navbar />
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <button onClick={handleEnroll}>Enroll</button>
      <h3>Lessons</h3>
      <ul>
        {course.lessons.map((lesson, idx) => (
          <li key={idx}>
            {lesson.title} - <a href={lesson.videoUrl} target="_blank">Watch</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CourseDetail;
