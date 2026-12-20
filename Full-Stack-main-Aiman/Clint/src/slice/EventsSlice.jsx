import { API_URL } from "../config.js";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  events: [],
  publicEvents: [],
  currentEvent: {},
  attendees: [],
  attendeeEvent: {},
  message: null,
  isLoading: false,
  isError: false,
  isSuccess: false,
};

// Add New Event
export const addEventThunk = createAsyncThunk(
  "events/addEventThunk",
  async (eventData, { rejectWithValue }) => {
    try {
      const myResult = await axios.post(
        `${API_URL}/addevent`,
        eventData,
      );
      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Event Creation Failed!",
      );
    }
  },
);

// Update Event
export const updateEventThunk = createAsyncThunk(
  "events/updateEventThunk",
  async (eventData, { rejectWithValue }) => {
    try {
      const myResult = await axios.put(
        `${API_URL}/updateevent`,
        eventData,
      );
      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Event Update Failed!",
      );
    }
  },
);

// Get My Events
export const getMyEventsThunk = createAsyncThunk(
  "events/getMyEventsThunk",
  async (email, { rejectWithValue }) => {
    try {
      const myResult = await axios.get(
        `${API_URL}/getmyevents/${email}`,
      );
      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to Get Events!",
      );
    }
  },
);

// Cancel Event
export const cancelEventThunk = createAsyncThunk(
  "events/cancelEventThunk",
  async (eventData, { rejectWithValue }) => {
    try {
      const myResult = await axios.put(
        `${API_URL}/cancelevent`,
        eventData,
      );
      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Event Cancel Failed!",
      );
    }
  },
);

// Delete Event
export const deleteEventThunk = createAsyncThunk(
  "events/deleteEventThunk",
  async (eventData, { rejectWithValue }) => {
    try {
      const myResult = await axios.delete(
        `${API_URL}/deleteevent/${eventData._id}`,
        { data: eventData },
      );

      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Event Delete Failed!",
      );
    }
  },
);

// Get Approved Events
export const getEventsThunk = createAsyncThunk(
  "events/getEventsThunk",
  async (_, { rejectWithValue }) => {
    try {
      const myResult = await axios.get(`${API_URL}/getevents`);

      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to Get Events!",
      );
    }
  },
);
// Get Event Details
export const getEventThunk = createAsyncThunk(
  "events/getEventThunk",
  async (id, { rejectWithValue }) => {
    try {
      const myResult = await axios.get(`${API_URL}/getevent/${id}`);

      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to Get Event!",
      );
    }
  },
);

// Get event attendees
export const getAttendeesThunk = createAsyncThunk(
  "events/getAttendeesThunk",
  async (eventData, { rejectWithValue }) => {
    try {
      const myResult = await axios.post(
        `${API_URL}/getattendees`,
        eventData,
      );

      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to Get Attendees!",
      );
    }
  },
);

export const eventsSlice = createSlice({
  name: "events",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Add Event
      .addCase(addEventThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })
      .addCase(addEventThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "New Event added!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;

        if (state.isSuccess) {
          state.events.push(action.payload.event);
        }
      })
      .addCase(addEventThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      // Update Event
      .addCase(updateEventThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })
      .addCase(updateEventThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "Event Updated Successfully!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;

        if (state.isSuccess) {
          // Find the existing event
          const index = state.events.findIndex(
            (event) => event._id == action.payload.event._id,
          );

          // Update event in Redux
          if (index != -1) {
            state.events[index] = action.payload.event;
          } else {
            state.events.push(action.payload.event);
          }
        }
      })
      .addCase(updateEventThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      // Get My Events
      .addCase(getMyEventsThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })
      .addCase(getMyEventsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "Events Found!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;

        if (state.isSuccess) {
          state.events = action.payload.events;
        }
      })
      .addCase(getMyEventsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      // Cancel Event
      .addCase(cancelEventThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })
      .addCase(cancelEventThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "Event Cancelled Successfully!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;

        if (state.isSuccess) {
          const index = state.events.findIndex(
            (event) => event._id == action.payload.event._id,
          );

          if (index != -1) {
            state.events[index] = action.payload.event;
          }
        }
      })
      .addCase(cancelEventThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      // Delete Event
      .addCase(deleteEventThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })
      .addCase(deleteEventThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "Event Deleted Successfully!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;

        if (state.isSuccess) {
          state.events = state.events.filter(
            (event) => event._id != action.payload.event._id,
          );
        }
      })
      .addCase(deleteEventThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      // Get Approved Events
      .addCase(getEventsThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })
      .addCase(getEventsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "Events Found!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;

        if (state.isSuccess) {
          state.publicEvents = action.payload.events;
        }
      })
      .addCase(getEventsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      // Get Event Details
      .addCase(getEventThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
        state.currentEvent = {};
      })
      .addCase(getEventThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "Event Found!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;

        if (state.isSuccess) {
          state.currentEvent = action.payload.event;
        }
      })
      .addCase(getEventThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      // Get event attendees
      .addCase(getAttendeesThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
        state.attendees = [];
        state.attendeeEvent = {};
      })

      .addCase(getAttendeesThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        if (state.message == "Attendees Found!") {
          state.isSuccess = true;
          state.isError = false;
          state.attendees = action.payload.attendees;
          state.attendeeEvent = action.payload.event;
        } else {
          state.isSuccess = false;
          state.isError = true;
        }
      })

      .addCase(getAttendeesThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      });
  },
});

export default eventsSlice.reducer;
