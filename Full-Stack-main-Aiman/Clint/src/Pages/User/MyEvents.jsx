import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { MdAdd, MdClose, MdSearch } from "react-icons/md";
import { Container, Row, Col, Alert, Spinner } from "reactstrap";
import Navbar from "../componts/navbar.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/EventHub.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";

import {
  getMyEventsThunk,
  updateEventThunk,
  cancelEventThunk,
  deleteEventThunk,
} from "../../slice/EventsSlice.jsx";

import { CATEGORIES, formatDate, formatMonth } from "../../data/events.js";

const TABS = ["All", "Approved", "Pending", "Draft", "Rejected", "Cancelled"];
const PAGE_SIZE = 5;

export default function MyEvents() {
  const dispatch = useDispatch();

  const { currentUser } = useSelector((state) => state.user);

  const {
    events: myEvents,
    isLoading,
    isError,
    message,
  } = useSelector((state) => state.events);

  const events = myEvents.filter(
    (event) => event.OwnerEmail === currentUser.email,
  );

  // Get my events
  useEffect(() => {
    if (currentUser.email) {
      dispatch(getMyEventsThunk(currentUser.email));
    }
  }, [dispatch, currentUser.email]);

  const [editId, setEditId] = useState(null);
  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [month, setMonth] = useState("all");
  const [page, setPage] = useState(1);

  const editing = events.find((e) => e._id === editId && e.State === "Draft");

  // Edit event values
  const initialValues = {
    Title: editing?.Title || "",
    Category: editing?.Category || "",
    Descrption: editing?.Descrption || "",
    Location: editing?.Location || "",
    lat: editing?.lat ?? "",
    lng: editing?.lng ?? "",
    Date: editing?.Date || "",
    TimeStart: editing?.TimeStart || "",
    TimeEnd: editing?.TimeEnd || "",
    NumberOfSets: editing?.NumberOfSets || "",
    EventPic: editing?.EventPic || "",
  };

  // Publish validation
  const validationSchema = yup.object({
    Title: yup.string().trim().required("Enter event name"),

    Category: yup.string().required("Select category"),

    Descrption: yup.string().trim().required("Enter description"),

    Location: yup.string().required("Select location"),

    lat: yup.number().min(-90).max(90).required("Enter latitude"),

    lng: yup.number().min(-180).max(180).required("Enter longitude"),

    Date: yup.string().required("Select date"),

    TimeStart: yup.string().required("Select start time"),

    TimeEnd: yup
      .string()
      .required("Select end time")
      .test("time", "End must be after start", function (value) {
        return (
          !value || !this.parent.TimeStart || value > this.parent.TimeStart
        );
      }),

    NumberOfSets: yup.number().integer().min(1).required("Enter seats"),

    EventPic: yup.string().url("Enter a valid URL"),
  });

  // Draft validation
  const draftValidation = yup.object({
    Title: yup.string().trim().required("Enter event name"),

    EventPic: yup.string().url("Enter a valid URL"),

    lat: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" ? undefined : value,
      )
      .min(-90)
      .max(90),

    lng: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" ? undefined : value,
      )
      .min(-180)
      .max(180),
  });

  // Update event
  const handleUpdateEvent = async (values, status) => {
    const eventData = {
      ...values,
      _id: editing._id,
      OwnerEmail: currentUser.email,
      Title: values.Title.trim(),
      NumberOfSets: Number(values.NumberOfSets) || 0,
      lat: values.lat === "" ? null : Number(values.lat),
      lng: values.lng === "" ? null : Number(values.lng),
      State: status,
    };

    const myResult = await dispatch(updateEventThunk(eventData));

    if (myResult.payload?.message == "Event Updated Successfully!") {
      setEditId(null);
    }
  };

  // Cancel event
  const handleCancel = async (event) => {
    if (window.confirm("Are you sure you want to cancel this event?")) {
      const myResult = await dispatch(
        cancelEventThunk({
          _id: event._id,
          OwnerEmail: currentUser.email,
        }),
      );

      if (myResult.payload?.message == "Event Cancelled Successfully!") {
        if (editId == event._id) {
          setEditId(null);
        }
      }
    }
  };

  // Delete event
  const handleDelete = async (event) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      const myResult = await dispatch(
        deleteEventThunk({
          _id: event._id,
          OwnerEmail: currentUser.email,
        }),
      );

      if (myResult.payload?.message == "Event Deleted Successfully!") {
        setEditId(null);
      }
    }
  };

  // Count events
  const count = (status) => {
    if (status == "All") {
      return events.length;
    } else {
      return events.filter((event) => event.State == status).length;
    }
  };

  // Get event months
  const months = [];

  events.forEach((event) => {
    if (event.Date) {
      const eventMonth = event.Date.slice(0, 7);

      if (!months.includes(eventMonth)) {
        months.push(eventMonth);
      }
    }
  });

  months.sort();

  // Filter events
  let filtered = events;

  if (tab != "All") {
    filtered = filtered.filter((event) => event.State == tab);
  }

  if (category != "all") {
    filtered = filtered.filter((event) => event.Category == category);
  }

  if (month != "all") {
    filtered = filtered.filter(
      (event) => event.Date && event.Date.startsWith(month),
    );
  }

  if (search != "") {
    filtered = filtered.filter((event) =>
      event.Title.toLowerCase().includes(search.toLowerCase()),
    );
  }

  // Pagination
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);

  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const from = filtered.length ? (current - 1) * PAGE_SIZE + 1 : 0;

  // Check login
  if (!currentUser.email) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Container fluid className="p-0">
      {/* Navbar */}
      <Row className="g-0">
        <Col>
          <Navbar variant="full" />
        </Col>
      </Row>

      <Row className="g-0 eh-shell">
        {/* User Dashboard Sidebar */}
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

        {/* Page Content */}
        <Col md="10" className="eh-main">
          {/* Page Header */}
          <div className="eh-head">
            <div>
              <h1 className="eh-page-title">My Events</h1>

              <p className="eh-page-sub">
                Manage your events, bookings, and attendee lists.
              </p>
            </div>

            <Link
              to="/CreateEvent"
              className="btn btn-primary btn-sm d-flex align-items-center gap-1"
            >
              <MdAdd size={16} /> Create Event
            </Link>
          </div>

          <div className="row g-3">
            <div className={editing ? "col-xl-8" : "col-12"}>
              <div className="eh-card">
                {/* Event Tabs */}
                <div className="eh-tabs">
                  {TABS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`eh-tab${tab === t ? " active" : ""}`}
                      onClick={() => {
                        setTab(t);
                        setPage(1);
                      }}
                    >
                      {t === "All" ? "All Events" : t} ({count(t)})
                    </button>
                  ))}
                </div>

                {/* Search and Filters */}
                <div className="eh-toolbar">
                  <div className="grow position-relative">
                    <MdSearch
                      size={14}
                      className="position-absolute eh-muted"
                      style={{ left: 10, top: 10 }}
                    />

                    <input
                      className="form-control"
                      style={{ paddingLeft: 30 }}
                      placeholder="Search event name..."
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                      }}
                    />
                  </div>

                  <select
                    className="form-select w-auto"
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="all">All categories</option>

                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>

                  <select
                    className="form-select w-auto"
                    value={month}
                    onChange={(e) => {
                      setMonth(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="all">All dates</option>

                    {months.map((m) => (
                      <option key={m} value={m}>
                        {formatMonth(m)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Events Table */}
                <div className="eh-table-wrap">
                  <table className="eh-table">
                    <thead>
                      <tr>
                        <th>Event name</th>
                        <th>Date</th>
                        <th>Bookings</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {rows.map((event) => (
                        <tr
                          key={event._id}
                          className={event._id === editId ? "selected" : ""}
                        >
                          <td className="fw-semibold">{event.Title}</td>

                          <td className="eh-muted">
                            {event.Date ? formatDate(event.Date) : "—"}
                          </td>

                          <td className="eh-muted">
                            {event.attendees?.length || 0} /{" "}
                            {event.NumberOfSets || "—"}
                          </td>

                          <td>
                            <span
                              className={`eh-badge ${(event.State || "Draft").toLowerCase()}`}
                            >
                              {event.State}
                            </span>
                          </td>

                          <td>
                            <div className="actions">
                              {/* Edit */}
                              {event.State === "Draft" && (
                                <button
                                  type="button"
                                  className="eh-link eh-link-btn"
                                  onClick={() => setEditId(event._id)}
                                  disabled={isLoading}
                                >
                                  Edit
                                </button>
                              )}

                              {/* Attendees */}
                              <Link
                                to={`/Attendees?id=${event._id}`}
                                className="eh-link"
                              >
                                Attendees
                              </Link>

                              {/* Cancel */}
                              {(event.State == "Pending" ||
                                event.State == "Approved") && (
                                <button
                                  type="button"
                                  className="eh-link danger eh-link-btn"
                                  disabled={isLoading}
                                  onClick={() => handleCancel(event)}
                                >
                                  Cancel
                                </button>
                              )}

                              {/* Delete */}
                              {event.State == "Draft" && (
                                <button
                                  type="button"
                                  className="eh-link danger eh-link-btn"
                                  disabled={isLoading}
                                  onClick={() => handleDelete(event)}
                                >
                                  Delete
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Loading */}
                  {isLoading && (
                    <div className="eh-empty">
                      <Spinner size="sm" /> Loading...
                    </div>
                  )}

                  {/* Error Message */}
                  {isError && <Alert color="danger">{message}</Alert>}

                  {/* Empty Events */}
                  {!isLoading && !isError && rows.length === 0 && (
                    <div className="eh-empty">
                      No events match your filters.
                    </div>
                  )}
                </div>

                {/* Pagination */}
                <div className="eh-footer">
                  <span>
                    Showing {from}-{from ? from + rows.length - 1 : 0} of{" "}
                    {filtered.length} events
                  </span>

                  <div className="eh-pager">
                    <button
                      type="button"
                      disabled={current === 1}
                      onClick={() => setPage(current - 1)}
                    >
                      ‹
                    </button>

                    <button type="button" className="current">
                      {current}
                    </button>

                    <button
                      type="button"
                      disabled={current === pages}
                      onClick={() => setPage(current + 1)}
                    >
                      ›
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Edit Event Panel */}
            {editing && (
              <div className="col-xl-4">
                <div className="eh-card">
                  <div className="eh-panel-head">
                    <h2 className="eh-card-title mb-0">Edit Event</h2>

                    <button
                      type="button"
                      className="eh-close"
                      onClick={() => setEditId(null)}
                      aria-label="Close"
                    >
                      <MdClose size={18} />
                    </button>
                  </div>

                  <Formik
                    key={editing._id}
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={(values) => handleUpdateEvent(values, "Pending")}
                  >
                    {({ values, setFieldError }) => (
                      <Form>
                        {/* Event Name */}
                        <div className="eh-field">
                          <label className="eh-label">Event Name</label>

                          <Field
                            type="text"
                            name="Title"
                            className="form-control"
                          />

                          <ErrorMessage
                            name="Title"
                            component="div"
                            className="eh-error"
                          />
                        </div>

                        {/* Category */}
                        <div className="eh-field">
                          <label className="eh-label">Category</label>

                          <Field
                            as="select"
                            name="Category"
                            className="form-select"
                          >
                            <option value="">Select category</option>

                            {CATEGORIES.map((c) => (
                              <option key={c}>{c}</option>
                            ))}
                          </Field>

                          <ErrorMessage
                            name="Category"
                            component="div"
                            className="eh-error"
                          />
                        </div>

                        {/* Description */}
                        <div className="eh-field">
                          <label className="eh-label">Description</label>

                          <Field
                            as="textarea"
                            rows="3"
                            name="Descrption"
                            className="form-control"
                          />

                          <ErrorMessage
                            name="Descrption"
                            component="div"
                            className="eh-error"
                          />
                        </div>

                        {/* Location */}
                        <div className="eh-field">
                          <label className="eh-label">Location</label>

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
                        </div>

                        {/* Latitude */}
                        <div className="eh-field">
                          <label className="eh-label">Latitude</label>

                          <Field
                            type="number"
                            step="any"
                            name="lat"
                            placeholder="Enter latitude"
                            className="form-control"
                          />

                          <ErrorMessage
                            name="lat"
                            component="div"
                            className="eh-error"
                          />
                        </div>

                        {/* Longitude */}
                        <div className="eh-field">
                          <label className="eh-label">Longitude</label>

                          <Field
                            type="number"
                            step="any"
                            name="lng"
                            placeholder="Enter longitude"
                            className="form-control"
                          />

                          <ErrorMessage
                            name="lng"
                            component="div"
                            className="eh-error"
                          />
                        </div>

                        {/* Date */}
                        <div className="eh-field">
                          <label className="eh-label">Date</label>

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
                        </div>

                        {/* Start Time */}
                        <div className="eh-field">
                          <label className="eh-label">Start Time</label>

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
                        </div>

                        {/* End Time */}
                        <div className="eh-field">
                          <label className="eh-label">End Time</label>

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
                        </div>

                        {/* Total Seats */}
                        <div className="eh-field">
                          <label className="eh-label">Total Seats</label>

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
                        </div>

                        {/* Event Image */}
                        <div className="eh-field">
                          <label className="eh-label">Event Image URL</label>

                          <Field
                            type="text"
                            name="EventPic"
                            className="form-control"
                          />

                          <ErrorMessage
                            name="EventPic"
                            component="div"
                            className="eh-error"
                          />
                        </div>

                        {/* Edit Buttons */}
                        <div className="d-flex justify-content-end gap-2">
                          <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => setEditId(null)}
                          >
                            Discard
                          </button>

                          <button
                            type="button"
                            className="btn btn-outline-primary btn-sm"
                            disabled={isLoading}
                            onClick={async () => {
                              try {
                                await draftValidation.validate(values);

                                await handleUpdateEvent(values, "Draft");
                              } catch (err) {
                                setFieldError(err.path, err.message);
                              }
                            }}
                          >
                            Save Changes
                          </button>

                          <button
                            type="submit"
                            className="btn btn-primary btn-sm"
                            disabled={isLoading}
                          >
                            Publish
                          </button>
                        </div>
                      </Form>
                    )}
                  </Formik>
                </div>
              </div>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
}
