import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./StudentNavbar.css";

const StudentNavbar = ({ setIsLoggedIn }) => { 
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    delete api.defaults.headers.common['Authorization'];
    if (setIsLoggedIn) setIsLoggedIn(false); 
    navigate("/login", { replace: true }); 
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">MyLearning</div>
      <ul className="navbar-menu">
        <li><Link to="/HomeStudent" className="nav-link">Home</Link></li>
        <li><Link to="/courses" className="nav-link">Courses</Link></li>
        <li><Link to="/quizzes" className="nav-link">Quizzes</Link></li>
        <li><Link to="/results" className="nav-link">Results</Link></li>
        <li><Link to="/certificates" className="nav-link">Certificates</Link></li>
      </ul>
      <button className="logout-btn" onClick={handleLogout}>Logout</button>
    </nav>
  );
};

export default StudentNavbar;
