import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTeachers } from "../features/teachers/teachersSlice";

import TeacherForm from "../components/TeacherForm";
import TeacherList from "../components/TeacherList";

import "./TeacherView.css";

const TeacherView = () => {
  const dispatch = useDispatch();

  const { teachers, status, error } = useSelector((state) => state.teachers);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTeachers());
    }
  }, [dispatch, status]);

  if (status === "loading") {
    return <h2 className="teacher-message">Loading teachers...</h2>;
  }

  if (status === "error") {
    return <h2 className="teacher-error">Error: {error}</h2>;
  }

  return (
    <div className="teacher-page">
      <div className="teacher-header">
        <h1>Teacher Management</h1>
        <p>Manage teachers and their information.</p>
      </div>

      <div className="teacher-content">
        <div className="teacher-form-section">
          <TeacherForm />
        </div>

        <div className="teacher-list-section">
          <TeacherList />
        </div>
      </div>
    </div>
  );
};

export default TeacherView;
