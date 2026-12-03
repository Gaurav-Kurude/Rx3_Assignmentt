import { useDispatch, useSelector } from "react-redux";
import { deleteTeacherAsync } from "../features/teachers/teachersSlice";
import "./TeacherList.css";

const TeacherList = () => {
  const dispatch = useDispatch();

  const { teachers, deleteStatus, deleteError } = useSelector(
    (state) => state.teachers,
  );

  const handleDelete = async (teacherId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this teacher?",
    );

    if (!confirmDelete) return;

    try {
      await dispatch(deleteTeacherAsync(teacherId)).unwrap();
      alert("Teacher deleted successfully!");
    } catch (error) {
      alert(error || "Failed to delete teacher.");
    }
  };

  if (teachers.length === 0) {
    return (
      <div className="teacher-empty">
        <p>No teachers found.</p>
      </div>
    );
  }

  return (
    <div className="teacher-list-container">
      <h2>Teacher List</h2>

      <div className="teacher-grid">
        {teachers.map((teacher) => (
          <div className="teacher-card" key={teacher._id}>
            <div className="teacher-card-header">
              <div className="teacher-avatar">
                {teacher.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3>{teacher.name}</h3>
                <span className="teacher-subject">{teacher.subject}</span>
              </div>
            </div>

            <div className="teacher-details">
              <p>
                <strong>Email:</strong> {teacher.email}
              </p>

              <p>
                <strong>Subject:</strong> {teacher.subject}
              </p>

              <p>
                <strong>Experience:</strong> {teacher.experience} years
              </p>
            </div>

            <button
              className="teacher-delete-btn"
              onClick={() => handleDelete(teacher._id)}
              disabled={deleteStatus === "loading"}
            >
              {deleteStatus === "loading" ? "Deleting..." : "Delete Teacher"}
            </button>
          </div>
        ))}
      </div>

      {deleteError && <p className="teacher-list-error">{deleteError}</p>}
    </div>
  );
};

export default TeacherList;
