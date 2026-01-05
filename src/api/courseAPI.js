import api from "./axios";

export const fetchCourses = async () => {
  const res = await api.get("/courses");
  return res.data;
};

export const enrollCourse = async (courseId) => {
  const res = await api.post("/enrollments", { courseId });
  return res.data;
};

export const fetchCourse = async (id) => {
  const res = await api.get(`/courses/${id}`);
  return res.data;
};

export const fetchLessons = async (courseId) => {
  const res = await api.get("/lessons");
  return res.data.filter(lesson => lesson.courseId === parseInt(courseId));
};


export const fetchLessonCompletions = async () => {
  const res = await api.get("/lessonCompletions");
  return res.data;
};




