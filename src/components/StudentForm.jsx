import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import {
  addStudentAsync,
  updateStudentAsync,
} from "../features/students/studentsSlice";

import "./StudentForm.css";

const StudentForm = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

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

        navigate(`/students/${studentToEdit._id}`);
      } else {
        await dispatch(addStudentAsync(newStudent)).unwrap();
        navigate("/");
      }
    } catch (error) {
      setFormError(typeof error === "string" ? error : "Something went wrong.");
    }
  };

  return (
    <div className="student-form-container">
      <h2>{isEditing ? "Update Student" : "Add Student"}</h2>

      <form className="student-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Age:</label>
          <input
            type="number"
            min="1"
            value={age}
            onChange={(event) => setAge(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Grade:</label>
          <input
            type="text"
            value={grade}
            onChange={(event) => setGrade(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Gender:</label>

          <div className="gender-options">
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
        </div>

        {isEditing && (
          <>
            <div className="form-group">
              <label>Attendance:</label>
              <input
                type="number"
                min="0"
                max="100"
                value={attendance}
                onChange={(event) => setAttendance(event.target.value)}
              />
            </div>

            <div className="form-group">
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

        {formError && <p className="form-error">{formError}</p>}

        {(addError || updateError) && (
          <p className="form-error">{addError || updateError}</p>
        )}

        <div className="form-buttons">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? "Please wait..."
              : isEditing
                ? "Update Student"
                : "Add Student"}
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={() =>
              isEditing
                ? navigate(`/students/${studentToEdit._id}`)
                : navigate("/")
            }
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
