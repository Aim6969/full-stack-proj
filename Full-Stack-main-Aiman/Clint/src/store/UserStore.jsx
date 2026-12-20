import { configureStore } from "@reduxjs/toolkit";
import usersSlice from "../slice/UserSlice.jsx";
import eventsSlice from "../slice/EventsSlice.jsx";
import adminSlice from "../slice/AdminSlice.jsx";
import bookingSlice from "../slice/BookingSlice.jsx";
const EventHubStore = configureStore({
  reducer: {
    user: usersSlice,
    events: eventsSlice,
    admin: adminSlice,
    booking: bookingSlice,
  },
});

export default EventHubStore;
