import React from "react";
import { useNavigate } from "react-router-dom";
import StudentNavbar from "../../components/StudentNavbar";
import "./CSS/HomeStudent.css";

const HomeStudent = () => {
  const navigate = useNavigate();

  return (
    <>
      {}
      <StudentNavbar onLogout={() => navigate("/login")} />

      <div className="home-student-container">
        {}
        <div className="welcome-section">
          <div className="welcome-content">
            <div className="welcome-badge">👋 Welcome Back!</div>
            <h1 className="welcome-title">
              Your Learning Journey <br />
              <span className="highlight">Starts Here</span>
            </h1>
            <p className="welcome-description">
              Use the navigation bar above to explore your courses, access lessons, 
              take quizzes, check your results, and download your certificates.
            </p>
          </div>

          <div className="welcome-illustration">
            <div className="illustration-circle circle-1"></div>
            <div className="illustration-circle circle-2"></div>
            <div className="illustration-circle circle-3"></div>
            <div className="illustration-icon">🎓</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeStudent;
