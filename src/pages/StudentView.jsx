import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "../features/students/studentsSlice";
import StudentList from "../components/StudentList";
import StudentForm from "../components/StudentForm";
import "./StudentView.css";

const StudentView = () => {
  const dispatch = useDispatch();

  const { students, status, error } = useSelector((state) => state.students);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  if (status === "loading") {
    return <h2 className="loading-message">Loading students...</h2>;
  }

  if (status === "error") {
    return <h2 className="error-message">Error: {error}</h2>;
  }

  return (
    <div className="student-page">
      <div className="student-header">
        <h1>Student Management</h1>
        <p>Manage your students and their academic information.</p>
      </div>

      <div className="student-content">
        <div className="student-form-section">
          <StudentForm />
        </div>

        <div className="student-list-section">
          <StudentList students={students} />
        </div>
      </div>
    </div>
  );
};

export default StudentView;
