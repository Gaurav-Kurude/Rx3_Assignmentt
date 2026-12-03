import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTeachers } from "../features/teachers/teachersSlice";
import TeacherForm from "../components/TeacherForm";
import TeacherList from "../components/TeacherList";

const TeacherView = () => {
  const dispatch = useDispatch();

  const { teachers, status, error } = useSelector((state) => state.teachers);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTeachers());
    }
  }, [dispatch, status]);

  if (status === "loading") {
    return <h2>Loading teachers...</h2>;
  }

  if (status === "error") {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Teacher View</h1>

      <TeacherForm />

      <TeacherList />
    </div>
  );
};

export default TeacherView;
