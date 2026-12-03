import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import {
  addStudentAsync,
  updateStudentAsync,
} from "../features/students/studentsSlice";

const StudentForm = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  // Get student data passed from StudentDetail
  const studentToEdit = location.state?.student;

  const { addStatus, addError, updateStatus, updateError } = useSelector(
    (state) => state.students,
  );

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");
  const [gender, setGender] = useState("");
  const [attendance, setAttendance] = useState("0");
  const [marks, setMarks] = useState("0");

  const [formError, setFormError] = useState("");

  const isEditing = Boolean(studentToEdit);

  const isSubmitting = addStatus === "loading" || updateStatus === "loading";

  // Pre-fill form when editing
  useEffect(() => {
    if (studentToEdit) {
      setName(studentToEdit.name);
      setAge(String(studentToEdit.age));
      setGrade(studentToEdit.grade);
      setGender(studentToEdit.gender);
      setAttendance(String(studentToEdit.attendance));
      setMarks(String(studentToEdit.marks));
    } else {
      setName("");
      setAge("");
      setGrade("");
      setGender("");
      setAttendance("0");
      setMarks("0");
    }

    setFormError("");
  }, [studentToEdit]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    const newStudent = {
      name: name.trim(),
      age: Number(age),
      grade: grade.trim(),
      gender,
      attendance: Number(attendance),
      marks: Number(marks),
    };

    // Validation
    if (!newStudent.name || !age || !newStudent.grade || !newStudent.gender) {
      setFormError("Please fill in all required fields.");
      return;
    }

    if (newStudent.age < 1) {
      setFormError("Age must be greater than 0.");
      return;
    }

    if (
      newStudent.marks < 0 ||
      newStudent.marks > 100 ||
      newStudent.attendance < 0 ||
      newStudent.attendance > 100
    ) {
      setFormError("Marks and attendance must be between 0 and 100.");
      return;
    }

    try {
      if (isEditing) {
        await dispatch(
          updateStudentAsync({
            id: studentToEdit._id,
            updatedStudent: newStudent,
          }),
        ).unwrap();

        // Navigate back to updated student details
        navigate(`/students/${studentToEdit._id}`);
      } else {
        await dispatch(addStudentAsync(newStudent)).unwrap();

        // Navigate back to student list
        navigate("/");
      }
    } catch (error) {
      setFormError(typeof error === "string" ? error : "Something went wrong.");
    }
  };

  return (
    <div>
      <h2>{isEditing ? "Update Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div>
          <label>Age:</label>
          <input
            type="number"
            min="1"
            value={age}
            onChange={(event) => setAge(event.target.value)}
            required
          />
        </div>

        <div>
          <label>Grade:</label>
          <input
            type="text"
            value={grade}
            onChange={(event) => setGrade(event.target.value)}
            required
          />
        </div>

        <div>
          <label>Gender:</label>

          {["Male", "Female", "Other"].map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="gender"
                value={value}
                checked={gender === value}
                onChange={(event) => setGender(event.target.value)}
              />
              {value}
            </label>
          ))}
        </div>

        {isEditing && (
          <>
            <div>
              <label>Attendance:</label>
              <input
                type="number"
                min="0"
                max="100"
                value={attendance}
                onChange={(event) => setAttendance(event.target.value)}
              />
            </div>

            <div>
              <label>Marks:</label>
              <input
                type="number"
                min="0"
                max="100"
                value={marks}
                onChange={(event) => setMarks(event.target.value)}
              />
            </div>
          </>
        )}

        {formError && <p style={{ color: "red" }}>{formError}</p>}

        {(addError || updateError) && (
          <p style={{ color: "red" }}>{addError || updateError}</p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Please wait..."
            : isEditing
              ? "Update Student"
              : "Add Student"}
        </button>

        <button
          type="button"
          onClick={() =>
            isEditing
              ? navigate(`/students/${studentToEdit._id}`)
              : navigate("/")
          }
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
