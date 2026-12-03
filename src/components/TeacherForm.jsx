import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTeacherAsync } from "../features/teachers/teachersSlice";
import "./TeacherForm.css";

const TeacherForm = () => {
  const dispatch = useDispatch();

  const { addStatus, addError } = useSelector((state) => state.teachers);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [experience, setExperience] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newTeacher = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      experience: Number(experience),
    };

    if (
      !newTeacher.name ||
      !newTeacher.email ||
      !newTeacher.subject ||
      experience === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (newTeacher.experience < 0) {
      alert("Experience cannot be negative.");
      return;
    }

    try {
      await dispatch(addTeacherAsync(newTeacher)).unwrap();

      alert("Teacher added successfully!");

      setName("");
      setEmail("");
      setSubject("");
      setExperience("");
    } catch (error) {
      alert(error || "Failed to add teacher.");
    }
  };

  return (
    <div className="teacher-form-container">
      <h2>Add Teacher</h2>

      <form className="teacher-form" onSubmit={handleSubmit}>
        <div className="teacher-form-group">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter teacher name"
          />
        </div>

        <div className="teacher-form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter email"
          />
        </div>

        <div className="teacher-form-group">
          <label>Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            placeholder="Enter subject"
          />
        </div>

        <div className="teacher-form-group">
          <label>Experience (years)</label>
          <input
            type="number"
            min="0"
            value={experience}
            onChange={(event) => setExperience(event.target.value)}
            placeholder="Enter experience in years"
          />
        </div>

        <button
          className="teacher-submit-btn"
          type="submit"
          disabled={addStatus === "loading"}
        >
          {addStatus === "loading" ? "Adding..." : "Add Teacher"}
        </button>

        {addError && <p className="teacher-form-error">{addError}</p>}
      </form>
    </div>
  );
};

export default TeacherForm;
