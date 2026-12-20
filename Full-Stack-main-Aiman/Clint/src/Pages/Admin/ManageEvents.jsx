import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  MdClose,
  MdSearch,
  MdOutlineCalendarMonth,
  MdOutlineLocationOn,
  MdOutlinePerson,
  MdCheck,
} from "react-icons/md";
import { Container, Row, Col, Spinner, Alert } from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/EventHub.css";
import EventBanner from "../componts/EventBanner.jsx";
import { CATEGORIES, formatDate, formatTime } from "../../data/events.js";
import AdminNavbar from "../componts/adminNavbar.jsx";

import {
  getAllEventsThunk,
  approveEventThunk,
  rejectEventThunk,
} from "../../slice/AdminSlice.jsx";

const TABS = ["All", "Approved", "Pending", "Draft", "Rejected", "Cancelled"];

const PAGE_SIZE = 6;

export default function ManageEvents() {
  const dispatch = useDispatch();

  const { adminEvents, isLoading, isError, message } = useSelector(
    (state) => state.admin,
  );

  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [reviewMessage, setReviewMessage] = useState("");

  // Get all events
  useEffect(() => {
    dispatch(getAllEventsThunk());
  }, [dispatch]);

  // Get selected event
  const selected = adminEvents.find((event) => event._id == selectedId);

  // Count events
  const count = (s) => {
    if (s == "All") {
      return adminEvents.length;
    } else {
      return adminEvents.filter((event) => event.State == s).length;
    }
  };

  // Filter events
  let filtered = adminEvents;

  if (tab != "All") {
    filtered = filtered.filter((event) => event.State == tab);
  }

  if (category != "all") {
    filtered = filtered.filter((event) => event.Category == category);
  }

  if (status != "all") {
    filtered = filtered.filter((event) => event.State == status);
  }

  if (search != "") {
    filtered = filtered.filter(
      (event) =>
        event.Title.toLowerCase().includes(search.toLowerCase()) ||
        event.OwnerEmail.toLowerCase().includes(search.toLowerCase()),
    );
  }

  // Pagination
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const current = Math.min(page, pages);

  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const from = filtered.length ? (current - 1) * PAGE_SIZE + 1 : 0;

  // Review event
  const review = (id) => {
    setSelectedId(id);
    setReviewMessage("");
  };

  // Approve event
  const approve = async () => {
    if (window.confirm("Are you sure you want to approve this event?")) {
      setReviewMessage("");

      const myResult = await dispatch(
        approveEventThunk({
          _id: selected._id,
        }),
      );

      if (myResult.payload?.message == "Event Approved Successfully!") {
        setReviewMessage("Event Approved Successfully!");
      }
    }
  };

  // Reject event
  const reject = async () => {
    if (window.confirm("Are you sure you want to reject this event?")) {
      setReviewMessage("");

      const myResult = await dispatch(
        rejectEventThunk({
          _id: selected._id,
        }),
      );

      if (myResult.payload?.message == "Event Rejected Successfully!") {
        setReviewMessage("Event Rejected Successfully!");
      }
    }
  };

  return (
    <Container fluid className="p-0">
      {/* Navbar */}
      <Row className="g-0">
        <Col>
          <AdminNavbar admin={true} />
        </Col>
      </Row>

      <Row className="g-0 eh-shell">
        {/* Admin Dashboard Sidebar */}
        <Col md="2" className="eh-sidebar">
          <div className="eh-sidebar-title">Admin Dashboard</div>

          <Link to="/AdminDashboard" className="eh-side-link">
            Overview
          </Link>

          <Link to="/ManageEvents" className="eh-side-link">
            Manage Events
          </Link>
        </Col>

        {/* Page Content */}
        <Col md="10" className="eh-main">
          <h1 className="eh-page-title">Manage Events</h1>

          <p className="eh-page-sub">
            Review submissions and keep every EventHub experience on standard.
          </p>

          {isError && <Alert color="danger">{message}</Alert>}

          <div className="row g-3">
            <div className={selected ? "col-xl-8" : "col-12"}>
              <div className="eh-card">
                {/* Status Tabs */}
                <div className="eh-tabs">
                  {TABS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`eh-tab${tab === t ? " active" : ""}`}
                      onClick={() => {
                        setTab(t);
                        setStatus("all");
                        setPage(1);
                      }}
                    >
                      {t === "All" ? "All Events" : t} ({count(t)})
                    </button>
                  ))}
                </div>

                {/* Filters */}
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
                      placeholder="Search event or organizer..."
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
                    value={status}
                    onChange={(e) => {
                      setStatus(e.target.value);
                      setTab("All");
                      setPage(1);
                    }}
                  >
                    <option value="all">All statuses</option>

                    {TABS.slice(1).map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Loading */}
                {isLoading && (
                  <div className="text-center p-3">
                    <Spinner />
                  </div>
                )}

                {/* Events Table */}
                <div className="eh-table-wrap">
                  <table className="eh-table">
                    <thead>
                      <tr>
                        <th>Event name</th>
                        <th>Organizer</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {rows.map((event) => (
                        <tr
                          key={event._id}
                          className={event._id === selectedId ? "selected" : ""}
                        >
                          <td className="fw-semibold">{event.Title}</td>

                          <td className="eh-muted">{event.OwnerEmail}</td>

                          <td className="eh-muted">
                            {event.Date ? formatDate(event.Date) : "—"}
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
                              <button
                                type="button"
                                className="eh-link eh-link-btn"
                                onClick={() => review(event._id)}
                              >
                                Review
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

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

            {/* Event Moderation Panel */}
            {selected && (
              <div className="col-xl-4">
                <div className="eh-card">
                  <div className="eh-panel-head">
                    <h2 className="eh-card-title mb-0">Event Moderation</h2>

                    <button
                      type="button"
                      className="eh-close"
                      onClick={() => setSelectedId(null)}
                      aria-label="Close"
                    >
                      <MdClose size={18} />
                    </button>
                  </div>

                  {/* Event Image */}
                  <div className="rounded overflow-hidden mb-3">
                    <EventBanner
                      category={selected.Category}
                      image={selected.EventPic}
                      height={120}
                    />
                  </div>

                  <h3 style={{ fontSize: 16, fontWeight: 700 }}>
                    {selected.Title}
                  </h3>

                  <span
                    className={`eh-badge ${selected.State.toLowerCase()} mb-2`}
                  >
                    {selected.State === "Pending"
                      ? "Pending Review"
                      : selected.State}
                  </span>

                  {/* Organizer */}
                  <div className="eh-meta mb-1">
                    <MdOutlinePerson size={13} />
                    Organized by {selected.OwnerEmail}
                  </div>

                  {/* Date and Time */}
                  <div className="eh-meta mb-1">
                    <MdOutlineCalendarMonth size={13} />

                    {selected.Date ? formatDate(selected.Date) : "—"}

                    {" · "}

                    {selected.TimeStart ? formatTime(selected.TimeStart) : "—"}
                  </div>

                  {/* Location and Seats */}
                  <div className="eh-meta mb-2">
                    <MdOutlineLocationOn size={13} />
                    {selected.Location || "—"}
                    {" · "}
                    {selected.NumberOfSets || 0} seats
                  </div>

                  {/* Description */}
                  <p className="eh-muted" style={{ fontSize: 11 }}>
                    {selected.Descrption}
                  </p>

                  {/* Approve and Reject */}
                  {selected.State === "Pending" && (
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm flex-fill d-flex align-items-center justify-content-center gap-1"
                        onClick={reject}
                        disabled={isLoading}
                      >
                        <MdClose size={14} />
                        Reject
                      </button>

                      <button
                        type="button"
                        className="btn btn-primary btn-sm flex-fill d-flex align-items-center justify-content-center gap-1"
                        onClick={approve}
                        disabled={isLoading}
                      >
                        <MdCheck size={14} />
                        Approve
                      </button>
                    </div>
                  )}

                  {/* Success Message */}
                  {reviewMessage && (
                    <Alert color="success" className="mt-3">
                      {reviewMessage}
                    </Alert>
                  )}
                </div>
              </div>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
}
