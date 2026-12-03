import { BrowserRouter, Routes, Route } from "react-router-dom";

import StudentView from "./pages/StudentView";
import StudentDetail from "./pages/StudentDetail";
import StudentForm from "./components/StudentForm";
import ClassView from "./pages/ClassView";
import SchoolView from "./pages/SchoolView";
import TeacherView from "./pages/TeacherView";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<StudentView />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/students/:id/edit" element={<StudentForm />} />
        <Route path="/class" element={<ClassView />} />
        <Route path="/school" element={<SchoolView />} />
        <Route path="/teachers" element={<TeacherView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
