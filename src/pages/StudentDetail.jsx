import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { deleteStudentAsync } from "../features/students/studentsSlice";

const StudentDetail = () => {
  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { deleteStatus, deleteError } = useSelector((state) => state.students);

  const student = useSelector((state) =>
    state.students.students.find((student) => student._id === id),
  );

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (!confirmDelete) return;

    try {
      await dispatch(deleteStudentAsync(id)).unwrap();

      alert("Student deleted successfully!");

      navigate("/");
    } catch (error) {
      alert(error || "Unable to delete student.");
    }
  };

  if (!student) {
    return <h2>Student not found!</h2>;
  }

  return (
    <div>
      <h2>Student Details</h2>

      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>Gender: {student.gender}</p>
      <p>Grade: {student.grade}</p>
      <p>Marks: {student.marks}</p>
      <p>Attendance: {student.attendance}%</p>

      <Link to={`/students/${student._id}/edit`} state={{ student }}>
        Edit Details
      </Link>

      <br />
      <br />

      <button onClick={handleDelete} disabled={deleteStatus === "loading"}>
        {deleteStatus === "loading" ? "Deleting..." : "Delete Student"}
      </button>

      {deleteError && <p style={{ color: "red" }}>{deleteError}</p>}

      <br />
      <br />

      <Link to="/">Back to Students</Link>
    </div>
  );
};

export default StudentDetail;
