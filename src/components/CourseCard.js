import React from "react";
import "./CourseCard.css";
import { Link } from "react-router-dom";
const CourseCard = ({ course, onEnroll, isEnrolling }) => {
  
  const imageUrl = `http://127.0.0.1:8000/${course.thumbnail}`;

  return (
    <div className="course-card">
      <img src={imageUrl} alt={course.title} className="course-thumbnail" />
      
      <div className="course-info">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-short">{course.shortdescription}</p>
       {course.longdescription && (
    <p className="course-long">{course.longdescription}</p>
  )}
        <p className="course-category">Category: {course.category}</p>
        <p className="course-difficulty">Difficulty: {course.difficulty}</p>
           <Link to={`/courses/${course.id}`} className="details-btn">
          Show Course Details
        </Link>
        <button 
          onClick={() => onEnroll(course.id)}
          disabled={isEnrolling}
          className="enroll-btn"
        >
          {isEnrolling ? "Enrolling..." : "Enroll"}
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
