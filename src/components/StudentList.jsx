import { Link } from "react-router-dom";
import "./StudentList.css";

const StudentList = ({ students }) => {
  return (
    <div className="student-list-container">
      <h2>Student List</h2>

      {students.length === 0 ? (
        <p className="no-students">No students found.</p>
      ) : (
        <div className="student-grid">
          {students.map((student) => (
            <div className="student-card" key={student._id}>
              <div className="student-card-header">
                <h3>{student.name}</h3>
                <span className="student-grade">{student.gender}</span>
              </div>

              <div className="student-info">
                <p>
                  <strong>Age:</strong> {student.age}
                </p>
                <p>
                  <strong>Gender:</strong> {student.gender}
                </p>
                <p>
                  <strong>Marks:</strong> {student.marks}
                </p>
                <p>
                  <strong>Attendance:</strong> {student.attendance}%
                </p>
              </div>

              <Link
                className="view-details-btn"
                to={`/students/${student._id}`}
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentList;
