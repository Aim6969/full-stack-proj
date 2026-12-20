import { API_URL } from "../config.js";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
  bookings: [],
  message: null,
  isLoading: false,
  isError: false,
  isSuccess: false,
};

// Book event
export const bookEventThunk = createAsyncThunk(
  "booking/bookEventThunk",
  async (bookingData, { rejectWithValue }) => {
    try {
      const myResult = await axios.put(
        `${API_URL}/bookevent`,
        bookingData,
      );

      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Event Booking Failed!",
      );
    }
  },
);

// Get my bookings
export const getMyBookingsThunk = createAsyncThunk(
  "booking/getMyBookingsThunk",
  async (email, { rejectWithValue }) => {
    try {
      const myResult = await axios.get(
        `${API_URL}/getmybookings/${email}`,
      );

      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to Get Bookings!",
      );
    }
  },
);

// Cancel booking
export const cancelBookingThunk = createAsyncThunk(
  "booking/cancelBookingThunk",
  async (bookingData, { rejectWithValue }) => {
    try {
      const myResult = await axios.put(
        `${API_URL}/cancelbooking`,
        bookingData,
      );

      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Booking Cancellation Failed!",
      );
    }
  },
);

const bookingSlice = createSlice({
  name: "booking",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Book event
      .addCase(bookEventThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })

      .addCase(bookEventThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        if (state.message == "Event Booked Successfully!") {
          state.isSuccess = true;
          state.isError = false;

          const index = state.bookings.findIndex(
            (event) => event._id == action.payload.event._id,
          );

          if (index == -1) {
            state.bookings.push(action.payload.event);
          } else {
            state.bookings[index] = action.payload.event;
          }
        } else {
          state.isSuccess = false;
          state.isError = true;
        }
      })

      .addCase(bookEventThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })

      // Get my bookings
      .addCase(getMyBookingsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })

      .addCase(getMyBookingsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        if (state.message == "Bookings Found!") {
          state.isSuccess = true;
          state.isError = false;
          state.bookings = action.payload.events;
        } else {
          state.isSuccess = false;
          state.isError = true;
        }
      })

      .addCase(getMyBookingsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })

      // Cancel booking
      .addCase(cancelBookingThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })

      .addCase(cancelBookingThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        if (state.message == "Booking Cancelled Successfully!") {
          state.isSuccess = true;
          state.isError = false;

          state.bookings = state.bookings.filter(
            (event) => event._id != action.payload.event._id,
          );
        } else {
          state.isSuccess = false;
          state.isError = true;
        }
      })

      .addCase(cancelBookingThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      });
  },
});

export default bookingSlice.reducer;
