import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Spinner,
  Alert,
} from "reactstrap";

import Navbar from "../componts/navbar.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/UserPages.css";

import { CiCalendar, CiClock2, CiLocationOn, CiUser } from "react-icons/ci";

import { getEventThunk } from "../../slice/EventsSlice.jsx";
import { bookEventThunk } from "../../slice/BookingSlice.jsx";
import { formatDate, formatTime } from "../../data/events.js";

export default function BookingConfirmation() {
  const dispatch = useDispatch();

  const { currentUser } = useSelector((state) => state.user);

  const {
    currentEvent,
    isLoading: eventLoading,
    isError: eventError,
    message: eventMessage,
  } = useSelector((state) => state.events);

  const { isLoading } = useSelector((state) => state.booking);

  const [params] = useSearchParams();
  const id = params.get("id");

  const [confirmed, setConfirmed] = useState(false);
  const [bookingError, setBookingError] = useState("");

  // Get event details
  useEffect(() => {
    setConfirmed(false);
    setBookingError("");

    if (id && currentUser.email) {
      dispatch(getEventThunk(id));
    }
  }, [id, dispatch, currentUser.email]);

  // Confirm booking
  const handleBooking = async () => {
    setBookingError("");

    const bookingData = {
      _id: id,
      email: currentUser.email,
    };

    const myResult = await dispatch(bookEventThunk(bookingData));

    if (myResult.payload?.message == "Event Booked Successfully!") {
      setConfirmed(true);
    } else {
      setBookingError(
        myResult.payload?.message ||
          myResult.payload ||
          "Event Booking Failed!",
      );
    }
  };

  // Check login
  if (!currentUser.email) {
    return <Navigate to="/Login" replace />;
  }

  return (
    <Container fluid className="p-0">
      {/* Navbar */}
      <Row className="g-0">
        <Col>
          <Navbar />
        </Col>
      </Row>

      <Container className="py-5 confirmation-page">
        <Row className="justify-content-center">
          <Col md="7" lg="6">
            <Card className="dashboard-card">
              <CardBody className="p-4 text-center">
                {/* Loading */}
                {eventLoading && <Spinner />}

                {/* Event error */}
                {!eventLoading && eventError && (
                  <Alert color="danger">{eventMessage}</Alert>
                )}

                {!eventLoading &&
                  !eventError &&
                  (!id || currentEvent._id != id) && (
                    <Alert color="danger">Event Not Found!</Alert>
                  )}

                {/* Booking details */}
                {!eventLoading &&
                  !eventError &&
                  id &&
                  currentEvent._id == id && (
                    <>
                      {confirmed ? (
                        <>
                          <div className="confirmation-check mb-3">✓</div>

                          <h2 className="fw-bold">Booking Confirmed!</h2>

                          <p className="text-muted">
                            Your booking details are shown below.
                          </p>
                        </>
                      ) : (
                        <>
                          <h2 className="fw-bold">Confirm Your Booking</h2>

                          <p className="text-muted">
                            Review your booking details below.
                          </p>
                        </>
                      )}

                      <hr />

                      {/* Ticket Details */}
                      <div className="text-start">
                        <h5 className="fw-bold mb-3">{currentEvent.Title}</h5>

                        <p>
                          <CiCalendar /> &nbsp;
                          {formatDate(currentEvent.Date)}
                        </p>

                        <p>
                          <CiClock2 /> &nbsp;
                          {formatTime(currentEvent.TimeStart)}
                          {" – "}
                          {formatTime(currentEvent.TimeEnd)}
                        </p>

                        <p>
                          <CiLocationOn /> &nbsp;
                          {currentEvent.Location}
                        </p>

                        <p>
                          <CiUser /> &nbsp;
                          {currentUser.fullname}
                        </p>

                        <p>
                          <strong>Ticket:</strong>
                          {" 1 × General Admission · Free"}
                        </p>

                        {confirmed && (
                          <p>
                            <strong>Event Reference:</strong> {currentEvent._id}
                          </p>
                        )}
                      </div>

                      <hr />

                      {/* Booking error */}
                      {bookingError && (
                        <Alert color="danger">{bookingError}</Alert>
                      )}

                      {/* Actions */}
                      {confirmed ? (
                        <>
                          <p className="small text-muted">
                            Please arrive 15 minutes before the event. Present
                            your ticket at the venue.
                          </p>

                          <div className="d-flex flex-wrap gap-2 justify-content-center mt-3">
                            <Button color="primary" tag={Link} to="/mybooking">
                              View My Bookings
                            </Button>

                            <Button
                              color="primary"
                              outline
                              tag={Link}
                              to="/events"
                            >
                              Explore Events
                            </Button>
                          </div>
                        </>
                      ) : (
                        <div className="d-flex flex-wrap gap-2 justify-content-center mt-3">
                          <Button
                            color="primary"
                            onClick={handleBooking}
                            disabled={isLoading}
                          >
                            {isLoading ? "Booking..." : "Confirm Booking"}
                          </Button>

                          <Button
                            color="secondary"
                            outline
                            tag={Link}
                            to={`/EventDeatail?id=${id}`}
                          >
                            Back to Event
                          </Button>
                        </div>
                      )}
                    </>
                  )}
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
