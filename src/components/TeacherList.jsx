import { useDispatch, useSelector } from "react-redux";
import { deleteTeacherAsync } from "../features/teachers/teachersSlice";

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
    return <p>No teachers found.</p>;
  }

  return (
    <div>
      <h2>Teacher List</h2>

      {teachers.map((teacher) => (
        <div key={teacher._id}>
          <h3>{teacher.name}</h3>
          <p>Email: {teacher.email}</p>
          <p>Subject: {teacher.subject}</p>
          <p>Experience: {teacher.experience} years</p>

          <button
            onClick={() => handleDelete(teacher._id)}
            disabled={deleteStatus === "loading"}
          >
            Delete Teacher
          </button>

          <hr />
        </div>
      ))}

      {deleteError && <p style={{ color: "red" }}>{deleteError}</p>}
    </div>
  );
};

export default TeacherList;
