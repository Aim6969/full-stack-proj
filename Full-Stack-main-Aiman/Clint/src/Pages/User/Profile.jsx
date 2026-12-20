import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  updateProfileThunk,
  updateNotificationsThunk,
} from "../../slice/UserSlice.jsx";
import ChangePhoto from "../componts/ChangePhoto.jsx";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  FormGroup,
  Label,
  Input,
  Spinner,
  Alert,
} from "reactstrap";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import AdminNavbar from "../componts/adminNavbar.jsx";
import Navbar from "../componts/navbar.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/UserPages.css";

export default function Profile() {
  const dispatch = useDispatch();

  // Get current user information
  const { currentUser, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.user,
  );

  const isAdmin = currentUser.role === "admin";

  // Control update messages
  const [submitted, setSubmitted] = useState(false);

  // Control photo popup
  const [photoModal, setPhotoModal] = useState(false);

  // Open or close popup
  const togglePhotoModal = () => {
    setSubmitted(false);
    setPhotoModal(!photoModal);
  };

  // Get saved notification preferences
  const bookingUpdates = currentUser.bookingUpdates ?? true;
  const eventReminders = currentUser.eventReminders ?? false;

  // Update user information
  const handleUpdateProfile = async (values) => {
    setSubmitted(true);

    const userData = {
      _id: currentUser._id,
      fullname: values.fullname,
      phonenumber: values.phonenumber,
      ...(isAdmin ? { role: "admin", password: values.password } : {}),
    };

    await dispatch(updateProfileThunk(userData));
  };

  // Check user login
  if (!currentUser._id) {
    return <Navigate to="/login" replace />;
  }

  // Update notification preferences
  const handleUpdateNotifications = async (booking, reminders) => {
    setSubmitted(false);

    const userData = {
      _id: currentUser._id,
      bookingUpdates: booking,
      eventReminders: reminders,
    };

    const result = await dispatch(updateNotificationsThunk(userData));

    if (result.payload?.message != "Notifications Updated Successfully!") {
      alert(result.payload?.message || result.payload || "Update Failed!");
    }
  };

  return (
    <Container fluid className="p-0">
      {/* Navbar */}
      <Row className="g-0">
        <Col>
          {isAdmin ? <AdminNavbar /> : <Navbar variant="full" />}
        </Col>
      </Row>

      <Row className="g-0 dashboard-page min-vh-100">
        {/* Sidebar */}
        <Col md="2" className="eh-sidebar">
          <div className="eh-sidebar-title">{isAdmin ? "Admin Dashboard" : "User Dashboard"}</div>
          {isAdmin ? <>
            <Link to="/AdminDashboard" className="eh-side-link">Overview</Link>
            <Link to="/ManageEvents" className="eh-side-link">Manage Events</Link>
          </> : <>
          <Link to="/UserDashboard" className="eh-side-link">
            Overview
          </Link>
          <Link to="/MyEvents" className="eh-side-link">
            My Events
          </Link>
          <Link to="/CreateEvent" className="eh-side-link">
            Create Event
          </Link>
          </>}
          <Link to="/profile" className="eh-side-link">
            My Profile
          </Link>
        </Col>

        {/* Profile Form */}
        <Col md="9" className="p-4">
          <h3 className="fw-bold mb-2">My Profile</h3>
          <p className="text-muted mb-4">Manage your personal information.</p>

          {/* Profile Information */}
          <Row>
            <Col md="8">
              <Card className="dashboard-card profile-card mb-4">
                <CardBody className="p-4">
                  <Row className="align-items-center">
                    {/* Profile Picture */}
                    {!isAdmin && <Col xs="auto">
                      <img
                        src={currentUser.ProfilePic}
                        alt="Profile"
                        className="rounded-circle"
                        width="70"
                        height="70"
                        style={{ objectFit: "cover" }}
                      />
                    </Col>}

                    {/* User Information */}
                    <Col>
                      <h4 className="fw-bold mb-2">{isAdmin ? currentUser.name : currentUser.fullname}</h4>
                      <small className="text-primary fw-bold">
                        {isAdmin ? "ADMIN ACCOUNT" : "USER ACCOUNT"}
                      </small>

                      {/* Display registration date */}
                      {currentUser.createdAt && (
                        <p className="text-muted mt-3 mb-0">
                          Member since{" "}
                          {new Date(currentUser.createdAt).toLocaleDateString(
                            "en-US",
                            { month: "long", year: "numeric" },
                          )}
                        </p>
                      )}
                    </Col>

                    {/* Open photo popup */}
                    {!isAdmin && <Col xs="auto">
                      <Button
                        color="link"
                        className="fw-bold"
                        onClick={togglePhotoModal}
                        disabled={isLoading}
                      >
                        Change photo
                      </Button>
                    </Col>}
                  </Row>
                </CardBody>
              </Card>
            </Col>
          </Row>

          <Row>
            {/* Personal Information */}
            <Col>
              <Card className="dashboard-card profile-card">
                <CardBody className="p-4">
                  <h5 className="mb-4">Personal Information</h5>

                  <Formik
                    enableReinitialize
                    initialValues={{
                      fullname: (isAdmin ? currentUser.name : currentUser.fullname) || "",
                      password: "",
                      email: currentUser.email || "",
                      phonenumber: currentUser.PhoneNumber || "",
                    }}
                    validationSchema={yup.object({
                      fullname: yup.string().required("Full name is required"),
                      ...(isAdmin ? { password: yup.string().required("Current password is required") } : { phonenumber: yup
                        .string()
                        .matches(/^[0-9]+$/, "Enter a valid phone number")
                        .required("Phone number is required") }),
                    })}
                    onSubmit={handleUpdateProfile}
                  >
                    <Form>
                      {/* Full Name */}
                      <FormGroup className="mb-3">
                        <Label>Full Name</Label>
                        <Field name="fullname" className="form-control" />
                        <ErrorMessage
                          name="fullname"
                          component="div"
                          className="text-danger small"
                        />
                      </FormGroup>

                      {/* Email */}
                      <FormGroup className="mb-3">
                        <Label>Email address</Label>
                        <Field
                          name="email"
                          type="email"
                          className="form-control bg-light"
                          readOnly
                        />
                      </FormGroup>

                      {/* Phone Number */}
                      {isAdmin ? <FormGroup className="mb-4">
                        <Label>Current Password</Label>
                        <Field name="password" type="password" className="form-control" />
                        <ErrorMessage name="password" component="div" className="text-danger small" />
                      </FormGroup> : <FormGroup className="mb-4">
                        <Label>Phone Number</Label>
                        <Field
                          name="phonenumber"
                          type="tel"
                          className="form-control"
                        />
                        <ErrorMessage
                          name="phonenumber"
                          component="div"
                          className="text-danger small"
                        />
                      </FormGroup>

                      }

                      {/* Update Messages */}
                      {submitted && isError && (
                        <Alert color="danger">{message}</Alert>
                      )}
                      {submitted && isSuccess && (
                        <Alert color="success">{message}</Alert>
                      )}

                      {/* Save Changes */}
                      <Button
                        color="primary"
                        type="submit"
                        disabled={isLoading}
                      >
                        {isLoading ? <Spinner size="sm" /> : "Save Changes"}
                      </Button>
                    </Form>
                  </Formik>
                </CardBody>
              </Card>
            </Col>

            {/* Notifications */}
            {!isAdmin && <Col md="5">
              <Card className="dashboard-card profile-card">
                <CardBody className="p-4">
                  <h5 className="fw-bold mb-1">Notifications</h5>
                  <p className="text-muted mb-4">
                    Choose the updates you receive.
                  </p>

                  {/* Booking Updates */}
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <h6 className="mb-1">Booking updates</h6>
                      <small className="text-muted">
                        Updates about your bookings
                      </small>
                    </div>
                    <Input
                      type="switch"
                      checked={bookingUpdates}
                      disabled={isLoading}
                      onChange={(e) =>
                        handleUpdateNotifications(
                          e.target.checked,
                          eventReminders,
                        )
                      }
                    />
                  </div>

                  {/* Event Reminders */}
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="mb-1">Event reminders</h6>
                      <small className="text-muted">
                        Before events you booked
                      </small>
                    </div>
                    <Input
                      type="switch"
                      checked={eventReminders}
                      disabled={isLoading}
                      onChange={(e) =>
                        handleUpdateNotifications(
                          bookingUpdates,
                          e.target.checked,
                        )
                      }
                    />
                  </div>
                </CardBody>
              </Card>
            </Col>}
          </Row>
        </Col>
      </Row>

      {/* Change Photo Popup */}
      {!isAdmin && <ChangePhoto isOpen={photoModal} toggle={togglePhotoModal} />}
    </Container>
  );
}
