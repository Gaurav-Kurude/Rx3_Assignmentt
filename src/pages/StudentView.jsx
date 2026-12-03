import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchStudents } from "../features/students/studentsSlice";
import StudentList from "../components/StudentList";
import StudentForm from "../components/StudentForm";

const StudentView = () => {
  const dispatch = useDispatch();

  const { students, status, error } = useSelector((state) => state.students);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  if (status === "loading") {
    return <h2>Loading...</h2>;
  }

  if (status === "error") {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Student View</h1>

      <Link to="/teachers">Teacher View</Link><br />

      <Link to="/school">School View</Link><br />

      <Link to="/class">Class View</Link>

      <StudentForm />

      <StudentList students={students} />
    </div>
  );
};

export default StudentView;
