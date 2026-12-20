import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  MdOutlineLocationOn,
  MdOutlineCalendarMonth,
  MdOutlineAccessTime,
} from "react-icons/md";

import { Spinner, Alert } from "reactstrap";
import Navbar from "../componts/navbar.jsx";
import EventBanner from "../componts/EventBanner.jsx";
import { getEventThunk } from "../../slice/EventsSlice.jsx";
import { formatDate, formatTime } from "../../data/events.js";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/EventHub.css";

export default function EventDeatail() {
  const dispatch = useDispatch();

  const { currentEvent, isLoading, isError, message } = useSelector(
    (state) => state.events,
  );

  const [params] = useSearchParams();
  const id = params.get("id");

  // Get event details
  useEffect(() => {
    if (id) {
      dispatch(getEventThunk(id));
    }
  }, [id, dispatch]);

  if (isLoading) {
    return (
      <>
        <Navbar variant="guest" />
        <div className="text-center p-5">
          <Spinner />
        </div>
      </>
    );
  }

  if (isError || !id || currentEvent._id != id) {
    return (
      <>
        <Navbar variant="guest" />

        <div className="eh-detail-page">
          <Alert color="danger">{isError ? message : "Event Not Found!"}</Alert>

          <Link to="/events">Back to Events</Link>
        </div>
      </>
    );
  }

  // Calculate available seats
  const booked = currentEvent.attendees.length;
  const seats = currentEvent.NumberOfSets;
  const left = seats - booked;

  let pct = 0;

  if (seats > 0) {
    pct = (booked / seats) * 100;
  }

  return (
    <>
      <Navbar variant="guest" />

      <div className="eh-detail-page">
        <Link to="/events" className="eh-link d-inline-block mb-3">
          ‹ Back to Events
        </Link>

        <div className="row g-4">
          {/* Event details */}
          <div className="col-lg-8">
            <div className="rounded overflow-hidden mb-3">
              <EventBanner
                category={currentEvent.Category}
                image={currentEvent.EventPic}
                height={230}
              />
            </div>

            <div className="d-flex justify-content-between align-items-start gap-3">
              <h1 className="eh-page-title" style={{ fontSize: 24 }}>
                {currentEvent.Title}
              </h1>

              <span className="eh-pill">{currentEvent.Category}</span>
            </div>

            <div className="d-flex gap-4 flex-wrap my-2 eh-meta">
              <span className="d-flex align-items-center gap-1">
                <MdOutlineLocationOn size={14} />
                {currentEvent.Location}
              </span>

              <span className="d-flex align-items-center gap-1">
                <MdOutlineCalendarMonth size={14} />
                {formatDate(currentEvent.Date)}
                {" · "}
                {formatTime(currentEvent.TimeStart)}
              </span>
            </div>

            <h2 className="eh-card-title mt-4">About This Event</h2>

            <p className="eh-muted" style={{ fontSize: 12, lineHeight: 1.7 }}>
              {currentEvent.Descrption}
            </p>
          </div>

          {/* Booking card */}
          <div className="col-lg-4">
            <div className="eh-card">
              <h2 className="eh-card-title mb-2" style={{ fontSize: 17 }}>
                {left > 0 ? `${left} seats available` : "Sold out"}
              </h2>

              <div className="eh-progress mb-1">
                <div style={{ width: `${pct}%` }} />
              </div>

              <div className="eh-help mb-3 text-end">
                {booked} / {seats} booked
              </div>

              {currentEvent.State == "Approved" && left > 0 ? (
                <Link
                  to={`/BookingConfirmation?id=${currentEvent._id}`}
                  className="btn btn-primary w-100 mb-2"
                >
                  Book Now
                </Link>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary w-100 mb-2"
                  disabled
                >
                  Booking not available
                </button>
              )}

              <div className="eh-help text-center mb-3">
                No payment required. Free event registration.
              </div>

              {/* Date */}
              <div className="eh-info-row">
                <MdOutlineCalendarMonth size={16} className="eh-muted" />

                <div>
                  <div className="label">Date</div>
                  {formatDate(currentEvent.Date)}
                </div>
              </div>

              {/* Time */}
              <div className="eh-info-row">
                <MdOutlineAccessTime size={16} className="eh-muted" />

                <div>
                  <div className="label">Time</div>
                  {formatTime(currentEvent.TimeStart)}
                  {" - "}
                  {formatTime(currentEvent.TimeEnd)}
                </div>
              </div>

              {/* Location */}
              <div className="eh-info-row">
                <MdOutlineLocationOn size={16} className="eh-muted" />

                <div>
                  <div className="label">Location</div>
                  {currentEvent.Location}
                </div>
              </div>

              {/* Google Maps */}
              {currentEvent.lat != null && currentEvent.lng != null && (
                <div className="mt-3">
                  <iframe
                    title="Event Location"
                    src={`https://maps.google.com/maps?q=${currentEvent.lat},${currentEvent.lng}&z=15&output=embed`}
                    width="100%"
                    height="200"
                    style={{ border: 0, borderRadius: 8 }}
                    loading="lazy"
                  />

                  <a
                    href={`https://www.google.com/maps?q=${currentEvent.lat},${currentEvent.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="eh-link"
                  >
                    View larger map ↗
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
