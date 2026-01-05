import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import HomeStudent from "./pages/StudentFrontend/HomeStudent";
import CourseList from "./pages/StudentFrontend/CourseListPage";
import CourseDetails from "./pages/StudentFrontend/CourseDetailsPage";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={isLoggedIn ? <Navigate to="/HomeStudent" /> : <Navigate to="/login" />} />
        <Route 
          path="/login" 
          element={isLoggedIn ? <Navigate to="/HomeStudent" /> : <Login onLogin={() => setIsLoggedIn(true)} />} 
        />
        <Route path="/register" element={isLoggedIn ? <Navigate to="/HomeStudent" /> : <Register />} />
        <Route path="/HomeStudent" element={isLoggedIn ? <HomeStudent setIsLoggedIn={setIsLoggedIn} /> : <Navigate to="/login" />} />
        <Route path="/courses" element={isLoggedIn ? <CourseList setIsLoggedIn={setIsLoggedIn} /> : <Navigate to="/login" />} />
        <Route path="/courses/:id" element={isLoggedIn ? <CourseDetails setIsLoggedIn={setIsLoggedIn} /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
