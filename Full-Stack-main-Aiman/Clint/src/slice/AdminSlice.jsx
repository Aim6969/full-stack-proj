import { API_URL } from "../config.js";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  adminEvents: [],
  users: [],
  message: null,
  isLoading: false,
  isError: false,
  isSuccess: false,
};

// Get all events
export const getAllEventsThunk = createAsyncThunk(
  "admin/getAllEventsThunk",
  async (_, { rejectWithValue }) => {
    try {
      const myResult = await axios.get(`${API_URL}/getallevents`);

      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to Get Events!",
      );
    }
  },
);

// Approve event
export const approveEventThunk = createAsyncThunk(
  "admin/approveEventThunk",
  async (eventData, { rejectWithValue }) => {
    try {
      const myResult = await axios.put(
        `${API_URL}/approveevent`,
        eventData,
      );

      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Event Approval Failed!",
      );
    }
  },
);

// Reject event
export const rejectEventThunk = createAsyncThunk(
  "admin/rejectEventThunk",
  async (eventData, { rejectWithValue }) => {
    try {
      const myResult = await axios.put(
        `${API_URL}/rejectevent`,
        eventData,
      );

      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Event Rejection Failed!",
      );
    }
  },
);

// Get user statistics
export const getUserStatsThunk = createAsyncThunk(
  "admin/getUserStatsThunk",
  async (_, { rejectWithValue }) => {
    try {
      const myResult = await axios.get(`${API_URL}/getuserstats`);

      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to Get User Statistics!",
      );
    }
  },
);

const adminSlice = createSlice({
  name: "admin",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      // Get all events
      .addCase(getAllEventsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })

      .addCase(getAllEventsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        if (state.message == "Events Found!") {
          state.isSuccess = true;
          state.isError = false;
          state.adminEvents = action.payload.events;
        } else {
          state.isSuccess = false;
          state.isError = true;
        }
      })

      .addCase(getAllEventsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })

      // Approve event
      .addCase(approveEventThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })

      .addCase(approveEventThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        if (state.message == "Event Approved Successfully!") {
          state.isSuccess = true;
          state.isError = false;

          const index = state.adminEvents.findIndex(
            (event) => event._id == action.payload.event._id,
          );

          if (index != -1) {
            state.adminEvents[index] = action.payload.event;
          }
        } else {
          state.isSuccess = false;
          state.isError = true;
        }
      })

      .addCase(approveEventThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })

      // Reject event
      .addCase(rejectEventThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })

      .addCase(rejectEventThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        if (state.message == "Event Rejected Successfully!") {
          state.isSuccess = true;
          state.isError = false;

          const index = state.adminEvents.findIndex(
            (event) => event._id == action.payload.event._id,
          );

          if (index != -1) {
            state.adminEvents[index] = action.payload.event;
          }
        } else {
          state.isSuccess = false;
          state.isError = true;
        }
      })

      .addCase(rejectEventThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      // Get user statistics
      .addCase(getUserStatsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })

      .addCase(getUserStatsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        if (state.message == "User Statistics Found!") {
          state.isSuccess = true;
          state.isError = false;
          state.users = action.payload.users;
        } else {
          state.isSuccess = false;
          state.isError = true;
        }
      })

      .addCase(getUserStatsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      });
  },
});

export default adminSlice.reducer;
