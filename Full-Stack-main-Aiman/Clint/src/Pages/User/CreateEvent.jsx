import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import { Container, Row, Col, Button, Spinner, Alert } from "reactstrap";
import { MdSend } from "react-icons/md";
import Navbar from "../componts/navbar.jsx";
import EventBanner from "../componts/EventBanner.jsx";
import { addEventThunk, updateEventThunk } from "../../slice/EventsSlice.jsx";
import { CATEGORIES } from "../../data/events.js";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/EventHub.css";

export default function CreateEvent() {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const { isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.events,
  );

  const [draftId, setDraftId] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  // Initial values
  const initialValues = {
    Title: "",
    Descrption: "",
    Category: "",
    Location: "",
    lat: "",
    lng: "",
    Date: "",
    TimeStart: "",
    TimeEnd: "",
    NumberOfSets: "",
    EventPic: "",
  };

  // Form validation
  const validationSchema = yup.object({
    Title: yup.string().trim().required("Enter event name"),
    Descrption: yup.string().trim().required("Enter description"),
    Category: yup.string().required("Select category"),
    Location: yup.string().required("Select location"),
    Date: yup.string().required("Select date"),
    TimeStart: yup.string().required("Select start time"),
    TimeEnd: yup
      .string()
      .required("Select end time")
      .test("time", "End must be after start", function (value) {
        return !value || value > this.parent.TimeStart;
      }),
    NumberOfSets: yup.number().integer().min(1).required("Enter seats"),
    EventPic: yup.string().url("Enter a valid URL"),
    lat: yup.number().min(-90).max(90).required("Enter latitude"),
    lng: yup.number().min(-180).max(180).required("Enter longitude"),
  });

  // Save or update event
  const handleSaveEvent = async (values, status, resetForm) => {
    setSubmitted(true);

    const eventData = {
      ...values,
      Title: values.Title.trim(),
      OwnerEmail: currentUser.email,
      NumberOfSets: Number(values.NumberOfSets) || 0,
      lat: values.lat === "" ? null : Number(values.lat),
      lng: values.lng === "" ? null : Number(values.lng),
      State: status,
    };

    let result;

    if (draftId) {
      result = await dispatch(updateEventThunk({ ...eventData, _id: draftId }));
    } else {
      result = await dispatch(addEventThunk(eventData));
    }

    if (result.payload?.event) {
      if (status == "Draft") {
        setDraftId(result.payload.event._id);
      } else {
        setDraftId(null);
        resetForm();
      }
    }
  };

  // Check login
  if (!currentUser._id) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Container fluid className="p-0">
      <Navbar variant="full" />

      <Row className="g-0 eh-shell">
        {/* Sidebar */}
        <Col md="2" className="eh-sidebar">
          <div className="eh-sidebar-title">User Dashboard</div>
          <Link to="/UserDashboard" className="eh-side-link">
            Overview
          </Link>
          <Link to="/MyEvents" className="eh-side-link">
            My Events
          </Link>
          <Link to="/CreateEvent" className="eh-side-link">
            Create Event
          </Link>
          <Link to="/profile" className="eh-side-link">
            My Profile
          </Link>
        </Col>

        <Col md="10" className="eh-main">
          <h1 className="eh-page-title">Create a New Event</h1>
          <p className="eh-page-sub">Add your event information below.</p>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) =>
              handleSaveEvent(values, "Pending", resetForm)
            }
          >
            {({ values, resetForm, setFieldError }) => (
              <Form>
                <Row className="g-3">
                  <Col xl="8">
                    <div className="eh-card">
                      <h2 className="eh-card-title">Event Information</h2>

                      <Row className="g-3">
                        {/* Event Name */}
                        <Col md="8">
                          <label className="eh-label">Event Name *</label>
                          <Field name="Title" className="form-control" />
                          <ErrorMessage
                            name="Title"
                            component="div"
                            className="eh-error"
                          />
                        </Col>

                        {/* Category */}
                        <Col md="4">
                          <label className="eh-label">Category *</label>
                          <Field
                            as="select"
                            name="Category"
                            className="form-select"
                          >
                            <option value="">Select category</option>
                            {CATEGORIES.map((category) => (
                              <option key={category}>{category}</option>
                            ))}
                          </Field>
                          <ErrorMessage
                            name="Category"
                            component="div"
                            className="eh-error"
                          />
                        </Col>

                        {/* Description */}
                        <Col md="12">
                          <label className="eh-label">Description *</label>
                          <Field
                            as="textarea"
                            name="Descrption"
                            rows="4"
                            className="form-control"
                          />
                          <ErrorMessage
                            name="Descrption"
                            component="div"
                            className="eh-error"
                          />
                        </Col>

                        {/* Location */}
                        <Col md="12">
                          <label className="eh-label">Location *</label>
                          <Field
                            as="select"
                            name="Location"
                            className="form-select"
                          >
                            <option value="">Select location</option>
                            <option value="Muscat">Muscat</option>
                            <option value="Salalah">Salalah</option>
                            <option value="Nizwa">Nizwa</option>
                            <option value="Sur">Sur</option>
                            <option value="Sohar">Sohar</option>
                            <option value="Al Khaburah">Al Khaburah</option>
                            <option value="Barka">Barka</option>
                            <option value="Ibri">Ibri</option>
                          </Field>
                          <ErrorMessage
                            name="Location"
                            component="div"
                            className="eh-error"
                          />
                        </Col>

                        {/* Latitude */}
                        <Col md="6">
                          <label className="eh-label">Latitude *</label>
                          <Field
                            type="number"
                            step="any"
                            name="lat"
                            className="form-control"
                          />
                          <ErrorMessage
                            name="lat"
                            component="div"
                            className="eh-error"
                          />
                        </Col>

                        {/* Longitude */}
                        <Col md="6">
                          <label className="eh-label">Longitude *</label>
                          <Field
                            type="number"
                            step="any"
                            name="lng"
                            className="form-control"
                          />
                          <ErrorMessage
                            name="lng"
                            component="div"
                            className="eh-error"
                          />
                        </Col>

                        {/* Date */}
                        <Col md="3">
                          <label className="eh-label">Date *</label>
                          <Field
                            type="date"
                            name="Date"
                            className="form-control"
                          />
                          <ErrorMessage
                            name="Date"
                            component="div"
                            className="eh-error"
                          />
                        </Col>

                        {/* Start Time */}
                        <Col md="3">
                          <label className="eh-label">Time Start *</label>
                          <Field
                            type="time"
                            name="TimeStart"
                            className="form-control"
                          />
                          <ErrorMessage
                            name="TimeStart"
                            component="div"
                            className="eh-error"
                          />
                        </Col>

                        {/* End Time */}
                        <Col md="3">
                          <label className="eh-label">Time End *</label>
                          <Field
                            type="time"
                            name="TimeEnd"
                            className="form-control"
                          />
                          <ErrorMessage
                            name="TimeEnd"
                            component="div"
                            className="eh-error"
                          />
                        </Col>

                        {/* Total Seats */}
                        <Col md="3">
                          <label className="eh-label">Total Seats *</label>
                          <Field
                            type="number"
                            name="NumberOfSets"
                            className="form-control"
                          />
                          <ErrorMessage
                            name="NumberOfSets"
                            component="div"
                            className="eh-error"
                          />
                        </Col>
                      </Row>

                      {/* Event Buttons */}
                      <div className="d-flex justify-content-end gap-2 mt-4">
                        <Button
                          type="button"
                          color="primary"
                          outline
                          disabled={isLoading}
                          onClick={async () => {
                            try {
                              await validationSchema
                                .pick(["Title", "EventPic"])
                                .validate(values);

                              await handleSaveEvent(values, "Draft", resetForm);
                            } catch (err) {
                              setFieldError(err.path, err.message);
                            }
                          }}
                        >
                          Save Draft
                        </Button>

                        <Button
                          color="primary"
                          type="submit"
                          disabled={isLoading}
                        >
                          {isLoading ? (
                            <Spinner size="sm" />
                          ) : (
                            <>
                              Publish Event <MdSend />
                            </>
                          )}
                        </Button>
                      </div>
                    </div>

                    {/* Result Messages */}
                    {submitted && isError && (
                      <Alert color="danger" className="mt-3">
                        {message}
                      </Alert>
                    )}

                    {submitted && isSuccess && (
                      <Alert color="success" className="mt-3">
                        {message} <Link to="/MyEvents">View My Events</Link>
                      </Alert>
                    )}
                  </Col>

                  {/* Event Banner */}
                  <Col xl="4">
                    <div className="eh-card mb-3">
                      <h2 className="eh-card-title">Event Banner</h2>

                      <EventBanner
                        category={values.Category || "Workshop"}
                        image={values.EventPic || null}
                        height={150}
                      />

                      <label className="eh-label mt-3">Event Image URL</label>
                      <Field name="EventPic" className="form-control" />
                      <ErrorMessage
                        name="EventPic"
                        component="div"
                        className="eh-error"
                      />
                    </div>

                    <div className="eh-card">
                      <h2 className="eh-card-title">Before you publish</h2>
                      <p className="eh-help">
                        Published events are sent to our team for approval.
                      </p>
                    </div>
                  </Col>
                </Row>
              </Form>
            )}
          </Formik>
        </Col>
      </Row>
    </Container>
  );
}
