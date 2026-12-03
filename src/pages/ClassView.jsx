import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchStudents,
  setFilter,
  setSortBy,
} from "../features/students/studentsSlice";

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

  // Filter students by gender
  const filteredStudents = students.filter((student) => {
    if (filter === "Boys") {
      return student.gender === "Male";
    }

    if (filter === "Girls") {
      return student.gender === "Female";
    }

    return true;
  });

  // Sort filtered students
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

  // Handle filter change
  const handleFilterChange = (event) => {
    dispatch(setFilter(event.target.value));
  };

  // Handle sort change
  const handleSortChange = (event) => {
    dispatch(setSortBy(event.target.value));
  };

  if (status === "loading" && students.length === 0) {
    return <h2>Loading students...</h2>;
  }

  if (status === "error" && students.length === 0) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Class View</h1>

      {/* Filter dropdown */}
      <div>
        <label>Filter by Gender: </label>

        <select value={filter} onChange={handleFilterChange}>
          <option value="All">All</option>
          <option value="Boys">Boys</option>
          <option value="Girls">Girls</option>
        </select>
      </div>

      <br />

      {/* Sort dropdown */}
      <div>
        <label>Sort By: </label>

        <select value={sortBy} onChange={handleSortChange}>
          <option value="name">Name</option>
          <option value="marks">Marks</option>
          <option value="attendance">Attendance</option>
        </select>
      </div>

      <br />

      {/* Student list */}
      <ul>
        {sortedStudents.map((student) => (
          <li key={student._id}>
            <p>Name: {student.name}</p>
            <p>Gender: {student.gender}</p>
            <p>Marks: {student.marks}</p>
            <p>Attendance: {student.attendance}%</p>
            <hr />
          </li>
        ))}
      </ul>

      {sortedStudents.length === 0 && <p>No students found.</p>}
    </div>
  );
};

export default ClassView;
