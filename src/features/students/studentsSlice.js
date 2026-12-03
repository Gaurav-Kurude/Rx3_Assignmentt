import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://rx3-assignment.vercel.app/students";

// FETCH students
export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

// ADD student
export const addStudentAsync = createAsyncThunk(
  "students/addStudent",
  async (newStudent, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, newStudent);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

// UPDATE student
export const updateStudentAsync = createAsyncThunk(
  "students/updateStudent",
  async ({ id, updatedStudent }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/${id}`, updatedStudent);

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

// DELETE student
export const deleteStudentAsync = createAsyncThunk(
  "students/deleteStudent",
  async (studentId, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${studentId}`);
      return studentId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

// Initial state
const initialState = {
  students: [],
  status: "idle",
  error: null,

  addStatus: "idle",
  addError: null,

  updateStatus: "idle",
  updateError: null,

  deleteStatus: "idle",
  deleteError: null,

  filter: "All",
  sortBy: "name",
};

export const studentsSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },

    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      // FETCH students
      .addCase(fetchStudents.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = "success";
        state.students = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload || action.error.message;
      })

      // ADD student
      .addCase(addStudentAsync.pending, (state) => {
        state.addStatus = "loading";
        state.addError = null;
      })
      .addCase(addStudentAsync.fulfilled, (state, action) => {
        state.addStatus = "success";
        state.students.push(action.payload);
      })
      .addCase(addStudentAsync.rejected, (state, action) => {
        state.addStatus = "error";
        state.addError = action.payload || action.error.message;
      })

      // UPDATE student
      .addCase(updateStudentAsync.pending, (state) => {
        state.updateStatus = "loading";
        state.updateError = null;
      })
      .addCase(updateStudentAsync.fulfilled, (state, action) => {
        state.updateStatus = "success";

        const index = state.students.findIndex(
          (student) => student._id === action.payload._id,
        );

        if (index !== -1) {
          state.students[index] = action.payload;
        }
      })
      .addCase(updateStudentAsync.rejected, (state, action) => {
        state.updateStatus = "error";
        state.updateError = action.payload || action.error.message;
      })

      // DELETE student
      .addCase(deleteStudentAsync.pending, (state) => {
        state.deleteStatus = "loading";
        state.deleteError = null;
      })
      .addCase(deleteStudentAsync.fulfilled, (state, action) => {
        state.deleteStatus = "success";

        state.students = state.students.filter(
          (student) => student._id !== action.payload,
        );
      })
      .addCase(deleteStudentAsync.rejected, (state, action) => {
        state.deleteStatus = "error";
        state.deleteError = action.payload || action.error.message;
      });
  },
});

export const { setFilter, setSortBy } = studentsSlice.actions;
export default studentsSlice.reducer;
