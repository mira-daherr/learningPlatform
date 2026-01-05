import React, { useEffect, useState } from "react";
import { fetchCourses, enrollCourse } from "../../api/courseAPI";
import CourseCard from "../../components/CourseCard";
import Filters from "../../components/Filters";
import "./CSS/CourseList.css";
import StudentNavbar from "../../components/StudentNavbar";

const CourseListPage = () => {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enrollingId, setEnrollingId] = useState(null);

  const [categoryFilter, setCategoryFilter] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("");
  const [categories, setCategories] = useState([]);
  const [difficulties, setDifficulties] = useState([]);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCourses();
      const published = data.filter(
        c => c.ispublished === 1 || c.ispublished === true
      );

      setCourses(published);
      setFilteredCourses(published);
      setCategories([...new Set(published.map(c => c.category))].filter(Boolean));
      setDifficulties([...new Set(published.map(c => c.difficulty))].filter(Boolean));
    } catch (err) {
      console.error("Error fetching courses:", err);
      setError("Failed to load courses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = [...courses];
    if (categoryFilter) filtered = filtered.filter(c => c.category === categoryFilter);
    if (difficultyFilter) filtered = filtered.filter(c => c.difficulty === difficultyFilter);
    setFilteredCourses(filtered);
  }, [categoryFilter, difficultyFilter, courses]);

  const handleEnroll = async (courseId) => {
    try {
      await enrollCourse(courseId);
      alert("✅ Successfully enrolled!");
    } catch (err) {
      console.error("Error enrolling:", err.response?.data || err);
      const errors = err.response?.data?.errors;
      if (errors) {
        if (errors.courseId) alert(`⚠️ ${errors.courseId[0]}`);
        if (errors.userId) alert(`⚠️ ${errors.userId[0]}`);
      } else {
        alert("❌ Failed to enroll. Try again.");
      }
    }
  };

  const handleResetFilters = () => {
    setCategoryFilter("");
    setDifficultyFilter("");
  };

  return (
    <>
      {/* Navbar */}
      <StudentNavbar />

      <div className="course-list-page">
        <h1>Available Courses</h1>

        <Filters
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          difficultyFilter={difficultyFilter}
          setDifficultyFilter={setDifficultyFilter}
          categories={categories}
          difficulties={difficulties}
          onReset={handleResetFilters}
        />

    
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && !error && filteredCourses.length === 0 && (
          <p>No courses found.</p>
        )}

        <div className="course-cards-container">
          {filteredCourses.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              onEnroll={handleEnroll}
              isEnrolling={enrollingId === course.id}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default CourseListPage;
