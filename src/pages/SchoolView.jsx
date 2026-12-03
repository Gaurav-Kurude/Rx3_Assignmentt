import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchStudents } from "../features/students/studentsSlice";
import { fetchTeachers } from "../features/teachers/teachersSlice";

import {
  updateSchoolStats,
  setTopStudent,
} from "../features/school/schoolSlice";

import "./SchoolView.css";

const SchoolView = () => {
  const dispatch = useDispatch();

  const { students, status: studentStatus } = useSelector(
    (state) => state.students,
  );

  const { teachers, status: teacherStatus } = useSelector(
    (state) => state.teachers,
  );

  const { totalStudents, averageAttendance, averageMarks, topStudent } =
    useSelector((state) => state.school);

  useEffect(() => {
    if (studentStatus === "idle") {
      dispatch(fetchStudents());
    }

    if (teacherStatus === "idle") {
      dispatch(fetchTeachers());
    }
  }, [dispatch, studentStatus, teacherStatus]);

  useEffect(() => {
    if (studentStatus !== "success") return;

    const totalStudents = students.length;

    const totalAttendance = students.reduce(
      (sum, student) => sum + student.attendance,
      0,
    );

    const totalMarks = students.reduce(
      (sum, student) => sum + student.marks,
      0,
    );

    const averageAttendance =
      totalStudents > 0 ? totalAttendance / totalStudents : 0;

    const averageMarks = totalStudents > 0 ? totalMarks / totalStudents : 0;

    const topStudent =
      totalStudents > 0
        ? students.reduce((top, student) =>
            student.marks > top.marks ? student : top,
          )
        : null;

    dispatch(
      updateSchoolStats({
        totalStudents,
        averageAttendance,
        averageMarks,
        topStudent,
      }),
    );

    dispatch(setTopStudent(topStudent));
  }, [students, studentStatus, dispatch]);

  if (studentStatus === "loading" || teacherStatus === "loading") {
    return <h2 className="school-message">Loading School Information...</h2>;
  }

  if (studentStatus === "error" || teacherStatus === "error") {
    return <h2 className="school-error">Unable to load school information.</h2>;
  }

  return (
    <div className="school-page">
      <div className="school-header">
        <h1>School Dashboard</h1>
        <p>Overview of school performance and management.</p>
      </div>

      <section className="school-section">
        <h2>Student Statistics</h2>

        <div className="stats-grid">
          <div className="stats-card">
            <h3>Total Students</h3>
            <p>{totalStudents}</p>
          </div>

          <div className="stats-card">
            <h3>Average Attendance</h3>
            <p>{averageAttendance.toFixed(2)}%</p>
          </div>

          <div className="stats-card">
            <h3>Average Marks</h3>
            <p>{averageMarks.toFixed(2)}</p>
          </div>

          <div className="stats-card top-student-card">
            <h3>Top Performing Student</h3>
            <p>{topStudent ? topStudent.name : "-"}</p>
            {topStudent && <span>{topStudent.marks}/100 Marks</span>}
          </div>
        </div>
      </section>

      <section className="school-section">
        <h2>Teacher Statistics</h2>

        <div className="stats-grid">
          <div className="stats-card teacher-total-card">
            <h3>Total Teachers</h3>
            <p>{teachers.length}</p>
          </div>
        </div>
      </section>

      <section className="school-section">
        <h2>Teacher Information</h2>

        {teachers.length === 0 ? (
          <p className="school-empty">No teachers available.</p>
        ) : (
          <div className="teacher-grid">
            {teachers.map((teacher) => (
              <div className="teacher-card" key={teacher._id}>
                <h3>{teacher.name}</h3>

                <p>
                  <strong>Subject:</strong> {teacher.subject}
                </p>

                <p>
                  <strong>Experience:</strong> {teacher.experience} years
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default SchoolView;
