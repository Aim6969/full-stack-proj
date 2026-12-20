import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  MdOutlinePeopleAlt,
  MdOutlineCalendarMonth,
  MdOutlineConfirmationNumber,
} from "react-icons/md";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Spinner,
  Alert,
} from "reactstrap";

import AdminNavbar from "../componts/adminNavbar.jsx";

import {
  getAllEventsThunk,
  getUserStatsThunk,
} from "../../slice/AdminSlice.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/EventHub.css";

export default function AdminDashboard() {
  const dispatch = useDispatch();

  const { adminEvents, users, isLoading, isError, message } = useSelector(
    (state) => state.admin,
  );

  // Get dashboard data
  useEffect(() => {
    const getData = async () => {
      const myResult = await dispatch(getAllEventsThunk());

      if (myResult.payload?.message == "Events Found!") {
        await dispatch(getUserStatsThunk());
      }
    };

    getData();
  }, [dispatch]);

  // Calculate statistics
  const totalUsers = users.length;
  const totalEvents = adminEvents.length;

  const pendingEvents = adminEvents.filter(
    (event) => event.State == "Pending",
  ).length;

  let totalBookings = 0;

  adminEvents.forEach((event) => {
    totalBookings += event.attendees?.length || 0;
  });

  // Current date
  const today = new Date();

  const currentMonth = today.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  // Last six months registrations
  const registrations = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);

    const month = date.toLocaleDateString("en-US", {
      month: "short",
    });

    const value = users.filter((user) => {
      const registeredDate = new Date(user.createdAt);

      return (
        registeredDate.getMonth() == date.getMonth() &&
        registeredDate.getFullYear() == date.getFullYear()
      );
    }).length;

    registrations.push({
      month: month,
      value: value,
    });
  }

  const latest = registrations[registrations.length - 1];

  const previous = registrations[registrations.length - 2];

  // Chart scale
  const maxValue = Math.max(...registrations.map((r) => r.value));

  const AXIS_MAX = Math.max(4, Math.ceil(maxValue / 4) * 4);

  const ticks = [AXIS_MAX, AXIS_MAX * 0.75, AXIS_MAX * 0.5, AXIS_MAX * 0.25, 0];

  // Dashboard cards
  const stats = [
    {
      icon: MdOutlinePeopleAlt,
      value: totalUsers,
      label: "Total Users",
      trend: `${latest.value} registered this month`,
    },
    {
      icon: MdOutlineCalendarMonth,
      value: totalEvents,
      label: "Total Events",
      trend: `${pendingEvents} pending approval`,
    },
    {
      icon: MdOutlineConfirmationNumber,
      value: totalBookings,
      label: "Total Bookings",
      trend: "Bookings across all events",
    },
  ];

  return (
    <Container fluid className="p-0">
      {/* Navbar */}
      <Row className="g-0">
        <Col>
          <AdminNavbar />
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
          {/* Page Header */}
          <div className="eh-head">
            <div>
              <h1 className="eh-page-title">Dashboard Overview</h1>

              <p className="eh-page-sub">
                A snapshot of your EventHub community and platform activity.
              </p>
            </div>

            <span className="eh-date-badge">
              <MdOutlineCalendarMonth size={14} />
              {currentMonth}
            </span>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="text-center p-3">
              <Spinner />
            </div>
          )}

          {/* Error Message */}
          {isError && <Alert color="danger">{message}</Alert>}

          {/* Dashboard Statistics */}
          {!isLoading && !isError && (
            <>
              <Row className="g-3 mb-4">
                {stats.map((s) => {
                  const Icon = s.icon;

                  return (
                    <Col md="4" key={s.label}>
                      <Card className="eh-card eh-stat border-0">
                        <CardBody>
                          <Icon size={22} className="eh-stat-icon" />

                          <div className="eh-stat-value">
                            {s.value.toLocaleString()}
                          </div>

                          <div className="eh-stat-label">{s.label}</div>

                          <div className="eh-stat-trend">{s.trend}</div>
                        </CardBody>
                      </Card>
                    </Col>
                  );
                })}
              </Row>

              {/* User Registrations Chart */}
              <Card className="eh-card border-0">
                <CardBody>
                  <div className="d-flex justify-content-between align-items-start">
                    <h2 className="eh-card-title">User Registrations</h2>

                    <span className="eh-muted" style={{ fontSize: 11 }}>
                      Last 6 months
                    </span>
                  </div>

                  <div className="d-flex align-items-baseline gap-3 mb-3">
                    <span
                      style={{
                        fontSize: 28,
                        fontWeight: 500,
                      }}
                    >
                      {latest.value}
                    </span>

                    <span className="eh-stat-trend">
                      {latest.value >= previous.value ? "↑" : "↓"}{" "}
                      {Math.abs(latest.value - previous.value)}
                      {" vs "}
                      {previous.month}
                    </span>
                  </div>

                  <div
                    className="eh-chart"
                    role="img"
                    aria-label="User registrations for the last six months"
                  >
                    <div className="eh-chart-axis">
                      {ticks.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>

                    <div className="eh-chart-plot">
                      {registrations.map((r) => (
                        <div
                          className="eh-chart-col"
                          key={r.month}
                          title={`${r.month}: ${r.value}`}
                        >
                          <div
                            className="eh-chart-bar"
                            style={{
                              height: `${(r.value / AXIS_MAX) * 100}%`,
                            }}
                          />

                          <span className="m">{r.month}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="eh-legend">
                    <i />
                    Registered users · {registrations[0].month}–{latest.month}
                  </div>
                </CardBody>
              </Card>
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
}
