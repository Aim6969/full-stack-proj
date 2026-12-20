import { API_URL } from "../config.js";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  currentUser: {},
  message: null, // message or server response message if any
  isLoading: false,
  isError: false,
  isSuccess: false,
};

//User Login Thunk
export const loginthunk = createAsyncThunk(
  "users/loginthunk",
  async (userData, { rejectWithValue }) => {
    try {
      const myResult = await axios.post(
        `${API_URL}/login`,
        userData,
      );
      return myResult.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Login Failed!");
    }
  },
);

//User Register Thunk
export const registerThunk = createAsyncThunk(
  "users/registerThunk",
  async (userData, { rejectWithValue }) => {
    try {
      const myResult = await axios.post(
        `${API_URL}/adduser`,
        userData,
      );
      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Registration Failed!",
      );
    }
  },
);

//thunk for forgot password
export const forgetPasswordThunk = createAsyncThunk(
  "users/forgetPasswordThunk",
  async (userData, { rejectWithValue }) => {
    try {
      const myResult = await axios.post(
        `${API_URL}/forgetpassword`,
        userData,
      );
      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Password Reset Request Failed!",
      );
    }
  },
);

//thunk for reset password
export const resetPasswordThunk = createAsyncThunk(
  "users/resetPasswordThunk",
  async (userData, { rejectWithValue }) => {
    try {
      const myResult = await axios.post(
        `${API_URL}/resetpassword`,
        userData,
      );
      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Password Reset Failed!",
      );
    }
  },
);

// Update user profile
export const updateProfileThunk = createAsyncThunk(
  "users/updateProfileThunk",
  async (userData, { rejectWithValue }) => {
    try {
      const myResult = await axios.put(
        `${API_URL}/updateprofile`,
        userData,
      );
      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Profile Update Failed!",
      );
    }
  },
);

// Update user profile photo
export const updatePhotoThunk = createAsyncThunk(
  "users/updatePhotoThunk",
  async (userData, { rejectWithValue }) => {
    try {
      const myResult = await axios.put(
        `${API_URL}/updatephoto`,
        userData,
      );
      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Profile Photo Update Failed!",
      );
    }
  },
);

// Update Notification Preferences
export const updateNotificationsThunk = createAsyncThunk(
  "users/updateNotificationsThunk",
  async (userData, { rejectWithValue }) => {
    try {
      const myResult = await axios.put(
        `${API_URL}/updatenotifications`,
        userData,
      );
      return myResult.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Notifications Update Failed!",
      );
    }
  },
);

export const usersSlice = createSlice({
  name: "users",
  initialState,

  reducers: {
    logutUser: (state) => {
      state.currentUser = {};
      state.message = null;
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = false;
    },
  },

  extraReducers: (builder) => {
    builder

      // for Login
      .addCase(loginthunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })

      .addCase(loginthunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "admin Login success" ||
        state.message == "user Login success"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;

        if (state.isSuccess) {
          state.currentUser = action.payload.currentUser;
        }
      })

      .addCase(loginthunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })

      // for Register
      .addCase(registerThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })

      .addCase(registerThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "New user added!.."
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;
      })

      .addCase(registerThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      //for forget password
      .addCase(forgetPasswordThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })
      .addCase(forgetPasswordThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "If the email exists, a reset link will be sent!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;
      })
      .addCase(forgetPasswordThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      //for reset password
      .addCase(resetPasswordThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })
      .addCase(resetPasswordThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "Password Updated Successfully!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;
      })
      .addCase(resetPasswordThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      // Update Profile
      .addCase(updateProfileThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })
      .addCase(updateProfileThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "Profile Updated Successfully!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;

        if (state.isSuccess) {
          // Update current user information
          state.currentUser = action.payload.currentUser;
        }
      })
      .addCase(updateProfileThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })

      // Update Profile Photo
      .addCase(updatePhotoThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })
      .addCase(updatePhotoThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "Profile Photo Updated Successfully!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;

        if (state.isSuccess) {
          // Update current user photo
          state.currentUser.ProfilePic = action.payload.ProfilePic;
        }
      })
      .addCase(updatePhotoThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      })
      // Update Notifications
      .addCase(updateNotificationsThunk.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = null;
      })
      // Update Notifications
      .addCase(updateNotificationsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;

        state.message == "Notifications Updated Successfully!"
          ? (state.isError = false)
          : (state.isError = true);

        state.isSuccess = !state.isError;

        if (state.isSuccess) {
          state.currentUser.bookingUpdates = action.payload.bookingUpdates;
          state.currentUser.eventReminders = action.payload.eventReminders;
        }
      })
      .addCase(updateNotificationsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.payload;
      });
  },
});

export const { logutUser } = usersSlice.actions;
export default usersSlice.reducer;
