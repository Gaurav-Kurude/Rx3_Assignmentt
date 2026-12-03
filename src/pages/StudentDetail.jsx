import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { deleteStudentAsync } from "../features/students/studentsSlice";

import "./StudentDetail.css";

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
    return (
      <div className="student-not-found">
        <h2>Student not found!</h2>
        <Link to="/">Back to Students</Link>
      </div>
    );
  }

  return (
    <div className="student-detail-page">
      <div className="detail-card">
        <div className="detail-header">
          <h2>Student Details</h2>
          <span className="detail-grade">{student.grade}</span>
        </div>

        <div className="detail-info">
          <div className="detail-item">
            <span>Name</span>
            <strong>{student.name}</strong>
          </div>

          <div className="detail-item">
            <span>Age</span>
            <strong>{student.age} Years</strong>
          </div>

          <div className="detail-item">
            <span>Gender</span>
            <strong>{student.gender}</strong>
          </div>

          <div className="detail-item">
            <span>Grade</span>
            <strong>{student.grade}</strong>
          </div>

          <div className="detail-item">
            <span>Marks</span>
            <strong>{student.marks}/100</strong>
          </div>

          <div className="detail-item">
            <span>Attendance</span>
            <strong>{student.attendance}%</strong>
          </div>
        </div>

        <div className="detail-actions">
          <Link
            className="edit-student-btn"
            to={`/students/${student._id}/edit`}
            state={{ student }}
          >
            Edit Details
          </Link>

          <button
            className="delete-student-btn"
            onClick={handleDelete}
            disabled={deleteStatus === "loading"}
          >
            {deleteStatus === "loading" ? "Deleting..." : "Delete Student"}
          </button>
        </div>

        {deleteError && <p className="detail-error">{deleteError}</p>}

        <Link className="back-students-link" to="/">
          ← Back to Students
        </Link>
      </div>
    </div>
  );
};

export default StudentDetail;
