import { Link } from "react-router-dom";

const StudentList = ({ students }) => {
  return (
    <div>
      <h2>Student List</h2>

      {students.map((student) => (
        <div key={student._id}>
          <h3>{student.name}</h3>

          <p>Age: {student.age}</p>
          <p>Gender: {student.gender}</p>
          <p>Grade: {student.grade}</p>
          <p>Marks: {student.marks}</p>
          <p>Attendance: {student.attendance}%</p>

          <Link to={`/students/${student._id}`}>View Details</Link>

          <hr />
        </div>
      ))}
    </div>
  );
};

export default StudentList;
