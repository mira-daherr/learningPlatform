import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchCourse, fetchLessons, fetchLessonCompletions } from "../../api/courseAPI";
import StudentNavbar from "../../components/StudentNavbar";
import "./CSS/CourseDetails.css";

const CourseDetailsPage = () => {
  const { id } = useParams();
  const [course, setCourse] = useState({});
  const [lessons, setLessons] = useState([]);
  const [completedLessons, setCompletedLessons] = useState([]);

  useEffect(() => {
    async function loadCourse() {
   
      const courseData = await fetchCourse(id);
      setCourse(courseData);

    
      const lessonData = await fetchLessons(id);
      setLessons(lessonData);

    
      const userId = localStorage.getItem("userId");
      const completions = await fetchLessonCompletions(userId);
      
      setCompletedLessons(completions.map(c => c.lessonId));
    }

    loadCourse();
  }, [id]);

  return (
    <>
      {/* Navbar */}
      <StudentNavbar />

      <div className="course-details-page">
        <h1>{course.title}</h1>
        <p>{course.longdescription}</p>

        <h2>Lesson List</h2>
        <table className="lesson-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Content</th>
              <th>Video URL</th>
              <th>Estimated Duration</th>
              <th>Status</th> {/* New column */}
            </tr>
          </thead>
          <tbody>
            {lessons.map(lesson => (
              <tr key={lesson.id}>
                <td>{lesson.lessonOrder}</td>
                <td>{lesson.title}</td>
                <td>{lesson.content}</td>
                <td>
                  {lesson.videoUrl ? (
                    <a
                      href={lesson.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Watch
                    </a>
                  ) : "-"}
                </td>
                <td>{lesson.estimatedDuration}</td>
                <td>
                  {completedLessons.includes(lesson.id) ? "✅ Completed" : "❌ Not Completed"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CourseDetailsPage;
