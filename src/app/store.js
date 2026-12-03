import { configureStore } from "@reduxjs/toolkit";
import { studentsSlice } from "../features/students/studentsSlice";
import { schoolSlice } from "../features/school/schoolSlice";
import teachersReducer from "../features/teachers/teachersSlice";

export default configureStore({
  reducer: {
    students: studentsSlice.reducer,
    school: schoolSlice.reducer,
    teachers: teachersReducer,
  },
});
