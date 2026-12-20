import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import {
  MdOutlineCalendarMonth,
  MdOutlineConfirmationNumber,
  MdOutlinePeopleAlt,
  MdOutlineEdit,
  MdMoreHoriz,
  MdAdd,
  MdArrowForward,
} from "react-icons/md";

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Table,
  Spinner,
  Alert,
} from "reactstrap";

import Navbar from "../componts/navbar.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/EventHub.css";

import { formatDate } from "../../data/events.js";
import { getMyEventsThunk } from "../../slice/EventsSlice.jsx";

export default function UserDashboard() {
  const dispatch = useDispatch();

  const { currentUser } = useSelector((state) => state.user);

  const { events, isLoading, isError, message } = useSelector(
    (state) => state.events,
  );

  // Get user events
  useEffect(() => {
    if (currentUser.email) {
      dispatch(getMyEventsThunk(currentUser.email));
    }
  }, [dispatch, currentUser.email]);

  // Current user's events
  const myEvents = events.filter(
    (event) => event.OwnerEmail == currentUser.email,
  );

  // Recent events
  const recentEvents = [...myEvents]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  // Calculate statistics
  const totalEvents = myEvents.length;

  const approvedEvents = myEvents.filter(
    (event) => event.State == "Approved",
  ).length;

  const activeEvents = myEvents.filter((event) => event.State == "Approved");

  let totalBookings = 0;
  let totalSeats = 0;
  let attendeeEmails = [];

  activeEvents.forEach((event) => {
    totalBookings += event.attendees.length;
    totalSeats += event.NumberOfSets;

    event.attendees.forEach((email) => {
      if (!attendeeEmails.includes(email)) {
        attendeeEmails.push(email);
      }
    });
  });

  const totalAttendees = attendeeEmails.length;

  // Events created this month
  const today = new Date();

  const monthlyEvents = myEvents.filter((event) => {
    const createdDate = new Date(event.createdAt);

    return (
      createdDate.getMonth() == today.getMonth() &&
      createdDate.getFullYear() == today.getFullYear()
    );
  }).length;

  // Summary cards
  const stats = [
    {
      icon: MdOutlineCalendarMonth,
      value: totalEvents,
      label: "Total Events",
      trend: `${monthlyEvents} new this month`,
    },
    {
      icon: MdOutlineConfirmationNumber,
      value: totalBookings,
      label: "Total Bookings",
      trend: `${totalSeats} total seats`,
    },
    {
      icon: MdOutlinePeopleAlt,
      value: totalAttendees,
      label: "Total Attendees",
      trend: `Across ${approvedEvents} approved events`,
    },
  ];

  // Get attendee bookings
  const eventBookings = [];

  activeEvents.forEach((event) => {
    event.attendees.forEach((email) => {
      eventBookings.push({
        email: email,
        eventId: event._id,
        eventTitle: event.Title,
        eventDate: event.Date,
        tickets: 1,
        status: "Confirmed",
      });
    });
  });

  const displayedBookings = eventBookings.slice(0, 5);

  // Check login
  if (!currentUser.email) {
    return <Navigate to="/Login" replace />;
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
          <div className="eh-head mb-3">
            <h1 className="eh-page-title">Overview</h1>

            <Link
              to="/CreateEvent"
              className="btn btn-primary btn-sm d-flex align-items-center gap-1"
            >
              <MdAdd size={16} /> Create Event
            </Link>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="text-center p-4">
              <Spinner />
            </div>
          )}

          {/* Error Message */}
          {!isLoading && isError && <Alert color="danger">{message}</Alert>}

          {!isLoading && !isError && (
            <>
              {/* Summary Cards */}
              <Row className="g-3 mb-4">
                {stats.map((s) => {
                  const Icon = s.icon;

                  return (
                    <Col md="4" key={s.label}>
                      <Card className="eh-card eh-stat border-0">
                        <CardBody>
                          <Icon size={24} className="eh-stat-icon" />

                          <div className="eh-stat-value">{s.value}</div>

                          <div className="eh-stat-label">{s.label}</div>

                          <div className="eh-stat-trend">{s.trend}</div>
                        </CardBody>
                      </Card>
                    </Col>
                  );
                })}
              </Row>

              {/* Recent Events */}
              <div className="eh-card mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h2 className="eh-card-title mb-0">Recent Events</h2>

                  <Link
                    to="/MyEvents"
                    className="eh-link d-flex align-items-center gap-1"
                  >
                    View all <MdArrowForward size={12} />
                  </Link>
                </div>

                <div className="eh-table-wrap">
                  <Table borderless className="eh-table plain">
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
                      {recentEvents.map((event) => (
                        <tr key={event._id}>
                          <td className="fw-semibold">{event.Title}</td>

                          <td className="eh-muted">
                            {event.Date ? formatDate(event.Date) : "—"}
                          </td>

                          <td className="eh-muted">
                            {event.attendees.length} /{" "}
                            {event.NumberOfSets || "—"}
                          </td>

                          <td>
                            <span
                              className={`eh-badge ${event.State.toLowerCase()}`}
                            >
                              {event.State}
                            </span>
                          </td>

                          <td>
                            <div className="actions">
                              {event.State == "Draft" && (
                                <Link
                                  to="/MyEvents"
                                  className="eh-link"
                                  title="Manage draft"
                                >
                                  <MdOutlineEdit size={15} />
                                </Link>
                              )}

                              <Link
                                to={`/Attendees?id=${event._id}`}
                                className="eh-link"
                                title="View attendees"
                              >
                                <MdMoreHoriz size={16} />
                              </Link>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>

                  {recentEvents.length == 0 && (
                    <div className="eh-empty">
                      No events found.{" "}
                      <Link to="/CreateEvent">Create Event</Link>
                    </div>
                  )}
                </div>
              </div>

              {/* Event Bookings */}
              <div className="eh-card">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h2 className="eh-card-title mb-0">Event Bookings</h2>

                  <Link
                    to="/MyEvents"
                    className="eh-link d-flex align-items-center gap-1"
                  >
                    View all events <MdArrowForward size={12} />
                  </Link>
                </div>

                <div className="eh-table-wrap">
                  <Table borderless className="eh-table plain">
                    <thead>
                      <tr>
                        <th>Attendee Email</th>
                        <th>Event</th>
                        <th>Event Date</th>
                        <th>Tickets</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {displayedBookings.map((b) => (
                        <tr key={`${b.eventId}-${b.email}`}>
                          <td className="fw-semibold">{b.email}</td>

                          <td className="eh-muted">
                            <Link
                              to={`/Attendees?id=${b.eventId}`}
                              className="eh-link"
                            >
                              {b.eventTitle}
                            </Link>
                          </td>

                          <td className="eh-muted">
                            {b.eventDate ? formatDate(b.eventDate) : "—"}
                          </td>

                          <td>{b.tickets}</td>

                          <td>
                            <span className="eh-badge approved">
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>

                  {displayedBookings.length == 0 && (
                    <div className="eh-empty">No bookings found.</div>
                  )}
                </div>
              </div>
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
}
