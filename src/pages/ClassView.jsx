import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchStudents,
  setFilter,
  setSortBy,
} from "../features/students/studentsSlice";

import "./ClassView.css";

const ClassView = () => {
  const dispatch = useDispatch();

  const { students, filter, sortBy, status, error } = useSelector(
    (state) => state.students,
  );

  useEffect(() => {
    if (students.length === 0) {
      dispatch(fetchStudents());
    }
  }, [dispatch, students.length]);

  const filteredStudents = students.filter((student) => {
    if (filter === "Boys") {
      return student.gender === "Male";
    }

    if (filter === "Girls") {
      return student.gender === "Female";
    }

    return true;
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    if (sortBy === "marks") {
      return a.marks - b.marks;
    }

    if (sortBy === "attendance") {
      return a.attendance - b.attendance;
    }

    return 0;
  });

  const handleFilterChange = (event) => {
    dispatch(setFilter(event.target.value));
  };

  const handleSortChange = (event) => {
    dispatch(setSortBy(event.target.value));
  };

  if (status === "loading" && students.length === 0) {
    return <h2 className="class-message">Loading students...</h2>;
  }

  if (status === "error" && students.length === 0) {
    return <h2 className="class-error">Error: {error}</h2>;
  }

  return (
    <div className="class-page">
      <div className="class-header">
        <h1>Class View</h1>
        <p>Manage and monitor classroom performance.</p>
      </div>

      <div className="class-controls">
        <div className="class-control-group">
          <label>Filter by Gender</label>

          <select value={filter} onChange={handleFilterChange}>
            <option value="All">All Students</option>
            <option value="Boys">Boys</option>
            <option value="Girls">Girls</option>
          </select>
        </div>

        <div className="class-control-group">
          <label>Sort By</label>

          <select value={sortBy} onChange={handleSortChange}>
            <option value="name">Name</option>
            <option value="marks">Marks</option>
            <option value="attendance">Attendance</option>
          </select>
        </div>
      </div>

      <div className="class-student-grid">
        {sortedStudents.map((student) => (
          <div className="class-student-card" key={student._id}>
            <h3>{student.name}</h3>

            <p>
              <strong>Gender:</strong> {student.gender}
            </p>

            <p>
              <strong>Marks:</strong> {student.marks}/100
            </p>

            <p>
              <strong>Attendance:</strong> {student.attendance}%
            </p>
          </div>
        ))}
      </div>

      {sortedStudents.length === 0 && (
        <p className="class-empty">No students found.</p>
      )}
    </div>
  );
};

export default ClassView;
