import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchStudents } from "../features/students/studentsSlice";
import { fetchTeachers } from "../features/teachers/teachersSlice";

import {
  updateSchoolStats,
  setTopStudent,
} from "../features/school/schoolSlice";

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

  // Fetch students and teachers
  useEffect(() => {
    if (studentStatus === "idle") {
      dispatch(fetchStudents());
    }

    if (teacherStatus === "idle") {
      dispatch(fetchTeachers());
    }
  }, [dispatch, studentStatus, teacherStatus]);

  // Calculate school statistics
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
    return <h2>Loading School Information...</h2>;
  }

  if (studentStatus === "error" || teacherStatus === "error") {
    return <h2>Unable to load school information.</h2>;
  }

  return (
    <div>
      <h1>School View</h1>

      <h2>Student Statistics</h2>

      <p>Total Students: {totalStudents}</p>

      <p>Average Attendance: {averageAttendance.toFixed(2)}%</p>

      <p>Average Marks: {averageMarks.toFixed(2)}</p>

      <p>Top Performing Student: {topStudent ? topStudent.name : "-"}</p>

      <hr />

      <h2>Teacher Statistics</h2>

      <p>Total Teachers: {teachers.length}</p>

      <h2>Teacher Information</h2>

      {teachers.length === 0 ? (
        <p>No teachers available.</p>
      ) : (
        <ul>
          {teachers.map((teacher) => (
            <li key={teacher._id}>
              <p>Name: {teacher.name}</p>
              <p>Subject: {teacher.subject}</p>
              <p>Experience: {teacher.experience} years</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SchoolView;
