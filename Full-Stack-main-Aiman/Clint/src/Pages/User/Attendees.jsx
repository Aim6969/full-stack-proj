import { useState, useEffect } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { MdOutlinePeopleAlt, MdSearch } from "react-icons/md";
import { Container, Row, Col, Spinner, Alert } from "reactstrap";

import Navbar from "../componts/navbar.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/EventHub.css";

import { formatDate, formatTime } from "../../data/events.js";
import { getAttendeesThunk } from "../../slice/EventsSlice.jsx";

const PAGE_SIZE = 6;

export default function Attendees() {
  const dispatch = useDispatch();

  const { currentUser } = useSelector((state) => state.user);

  const { attendees, attendeeEvent, isLoading, isError, message } = useSelector(
    (state) => state.events,
  );

  const [params] = useSearchParams();
  const id = params.get("id");

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // Get event attendees
  useEffect(() => {
    if (id && currentUser.email) {
      dispatch(
        getAttendeesThunk({
          _id: id,
          OwnerEmail: currentUser.email,
        }),
      );
    }
  }, [dispatch, id, currentUser.email]);

  // Selected event
  const event = attendeeEvent;

  // Calculate statistics
  const total = event.attendees?.length || 0;
  const seats = event.NumberOfSets || 0;
  const available = Math.max(0, seats - total);

  let pct = 0;

  if (seats > 0) {
    pct = Math.round((total / seats) * 100);
  }

  // Search attendees
  const q = search.toLowerCase();

  const filtered = attendees.filter(
    (a) =>
      a.fullname.toLowerCase().includes(q) || a.email.toLowerCase().includes(q),
  );

  // Pagination
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const current = Math.min(page, pages);

  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const from = filtered.length ? (current - 1) * PAGE_SIZE + 1 : 0;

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
          <h1 className="eh-page-title">Attendees</h1>

          {/* Loading */}
          {isLoading && (
            <div className="text-center p-4">
              <Spinner />
            </div>
          )}

          {/* Error Message */}
          {!isLoading && isError && <Alert color="danger">{message}</Alert>}

          {/* Event Not Found */}
          {!isLoading &&
            !isError &&
            (!id ||
              event._id != id ||
              event.OwnerEmail != currentUser.email) && (
              <div className="eh-empty">
                Event Not Found. <Link to="/MyEvents">Back to My Events</Link>
              </div>
            )}

          {/* Event Details */}
          {!isLoading &&
            !isError &&
            id &&
            event._id == id &&
            event.OwnerEmail == currentUser.email && (
              <>
                <p className="eh-page-sub">
                  {event.Title} · {event.Date ? formatDate(event.Date) : "—"} ·{" "}
                  {event.TimeStart ? formatTime(event.TimeStart) : "—"} ·{" "}
                  {event.Location}
                </p>

                {/* Booking Statistics */}
                <div className="eh-card mb-3">
                  <Row className="mb-3">
                    <Col md="4">
                      <div className="d-flex align-items-center gap-3">
                        <MdOutlinePeopleAlt size={24} color="#0866ff" />

                        <div>
                          <div className="eh-stat-value">{total}</div>

                          <div className="eh-stat-label">Total Attendees</div>
                        </div>
                      </div>
                    </Col>

                    <Col md="4">
                      <div className="eh-stat-value">{seats}</div>

                      <div className="eh-stat-label">Total Seats</div>
                    </Col>

                    <Col md="4">
                      <div className="eh-stat-value">{available}</div>

                      <div className="eh-stat-label">Available Seats</div>
                    </Col>
                  </Row>

                  <div className="d-flex justify-content-between eh-help mb-1">
                    <span>Booking progress</span>

                    <span className="text-primary fw-semibold">
                      {pct}% · {available} remaining
                    </span>
                  </div>

                  <div className="eh-progress">
                    <div
                      style={{
                        width: `${Math.min(pct, 100)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Attendees Table */}
                <div className="eh-card">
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
                        placeholder="Search attendee name or email..."
                        value={search}
                        onChange={(e) => {
                          setSearch(e.target.value);
                          setPage(1);
                        }}
                      />
                    </div>
                  </div>

                  <div
                    className="text-primary fw-semibold mb-2"
                    style={{ fontSize: 12 }}
                  >
                    All Attendees ({filtered.length})
                  </div>

                  <div className="eh-table-wrap">
                    <table className="eh-table">
                      <thead>
                        <tr>
                          <th>Attendee</th>
                          <th>Phone number</th>
                          <th>Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {rows.map((a) => (
                          <tr key={a.email}>
                            <td>
                              <div className="fw-semibold">{a.fullname}</div>

                              <div
                                className="eh-muted"
                                style={{ fontSize: 10 }}
                              >
                                {a.email}
                              </div>
                            </td>

                            <td className="eh-muted">{a.PhoneNumber || "—"}</td>

                            <td className="text-success">Registered</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {rows.length === 0 && (
                      <div className="eh-empty">No attendees found.</div>
                    )}
                  </div>

                  {/* Pagination */}
                  <div className="eh-footer">
                    <span>
                      Showing {from}-{from ? from + rows.length - 1 : 0} of{" "}
                      {filtered.length} attendees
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
              </>
            )}
        </Col>
      </Row>
    </Container>
  );
}
