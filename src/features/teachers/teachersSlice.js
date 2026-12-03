import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://rx3-assignment.vercel.app/teachers";

// Fetch all teachers
export const fetchTeachers = createAsyncThunk(
  "teachers/fetchTeachers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch teachers",
      );
    }
  },
);

// Add a teacher
export const addTeacherAsync = createAsyncThunk(
  "teachers/addTeacher",
  async (newTeacher, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, newTeacher);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add teacher",
      );
    }
  },
);

// Delete a teacher
export const deleteTeacherAsync = createAsyncThunk(
  "teachers/deleteTeacher",
  async (teacherId, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${teacherId}`);
      return teacherId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete teacher",
      );
    }
  },
);

const initialState = {
  teachers: [],
  status: "idle",
  error: null,
  addStatus: "idle",
  addError: null,
  deleteStatus: "idle",
  deleteError: null,
};

export const teachersSlice = createSlice({
  name: "teachers",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      // Fetch teachers
      .addCase(fetchTeachers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTeachers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.teachers = action.payload;
      })
      .addCase(fetchTeachers.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload;
      })

      // Add teacher
      .addCase(addTeacherAsync.pending, (state) => {
        state.addStatus = "loading";
        state.addError = null;
      })
      .addCase(addTeacherAsync.fulfilled, (state, action) => {
        state.addStatus = "succeeded";
        state.teachers.push(action.payload);
      })
      .addCase(addTeacherAsync.rejected, (state, action) => {
        state.addStatus = "error";
        state.addError = action.payload;
      })

      // Delete teacher
      .addCase(deleteTeacherAsync.pending, (state) => {
        state.deleteStatus = "loading";
        state.deleteError = null;
      })
      .addCase(deleteTeacherAsync.fulfilled, (state, action) => {
        state.deleteStatus = "succeeded";
        state.teachers = state.teachers.filter(
          (teacher) => teacher._id !== action.payload,
        );
      })
      .addCase(deleteTeacherAsync.rejected, (state, action) => {
        state.deleteStatus = "error";
        state.deleteError = action.payload;
      });
  },
});

export default teachersSlice.reducer;
