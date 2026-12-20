import Login from "./Pages/User/Login.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import Home from "./Pages/User/Home.jsx";
import ForgetPassword from "./Pages/User/Forgetpass.jsx";
import UpdatePassword from "./Pages/User/updatepass.jsx";
import Events from "./Pages/User/Events.jsx";
import MyBookings from "./Pages/User/MyBookings.jsx";
import Register from "./Pages/User/Register.jsx";
// User pages
import UserDashboard from "./Pages/User/UserDashboard.jsx";
import MyEvents from "./Pages/User/MyEvents.jsx";
import CreateEvent from "./Pages/User/CreateEvent.jsx";
import Attendees from "./Pages/User/Attendees.jsx";
import Profile from "./Pages/User/Profile.jsx";
import EventDeatail from "./Pages/User/EventDeatail.jsx";
import BookingConfirmation from "./Pages/User/BookingConfirmation.jsx";

// Admin pages
import AdminDashboard from "./Pages/Admin/AdminDashboard.jsx";
import ManageEvents from "./Pages/Admin/ManageEvents.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default page */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* Public pages */}
        <Route path="/Login" element={<Login />} />
        <Route path="/Forgetpassword" element={<ForgetPassword />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />

        {/* Reset password using email token */}
        <Route path="/updatepass/:token" element={<UpdatePassword />} />

        <Route path="/events" element={<Events />} />
        <Route path="/EventDeatail" element={<EventDeatail />} />
        <Route path="/mybooking" element={<MyBookings />} />

        {/* User dashboard */}
        <Route path="/UserDashboard" element={<UserDashboard />} />
        <Route
          path="/dashboard"
          element={<Navigate to="/UserDashboard" replace />}
        />
        <Route path="/MyEvents" element={<MyEvents />} />
        <Route path="/CreateEvent" element={<CreateEvent />} />
        <Route path="/Attendees" element={<Attendees />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/BookingConfirmation" element={<BookingConfirmation />} />

        {/* Admin dashboard */}
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/ManageEvents" element={<ManageEvents />} />

        {/* Redirect unknown pages */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
