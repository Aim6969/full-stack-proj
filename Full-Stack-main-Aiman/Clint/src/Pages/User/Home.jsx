import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  Container,
  Row,
  Col,
  FormGroup,
  Button,
  Card,
  CardBody,
  CardImg,
  CardTitle,
  CardText,
  Input,
  Spinner,
  Alert,
} from "reactstrap";

import Navbar from "../componts/navbar.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/Home.css";

import { getEventsThunk } from "../../slice/EventsSlice.jsx";
import { formatDate, formatTime } from "../../data/events.js";

export default function Home() {
  const dispatch = useDispatch();

  const { publicEvents, isLoading, isError, message } = useSelector(
    (state) => state.events,
  );

  const [search, setSearch] = useState("");
  const [searchValue, setSearchValue] = useState("");

  // Get approved events
  useEffect(() => {
    dispatch(getEventsThunk());
  }, [dispatch]);

  // Get upcoming events
  let upcomingEvents = publicEvents.filter((event) => {
    return (
      event.State == "Approved" &&
      new Date(event.Date + "T" + event.TimeStart + "+04:00") > new Date()
    );
  });

  // Search events
  if (searchValue != "") {
    upcomingEvents = upcomingEvents.filter((event) =>
      event.Title.toLowerCase().includes(searchValue.toLowerCase()),
    );
  }

  // Sort events by date
  upcomingEvents = upcomingEvents.sort((a, b) => {
    return (
      new Date(a.Date + "T" + a.TimeStart) -
      new Date(b.Date + "T" + b.TimeStart)
    );
  });

  // Display the nearest three events
  const homeEvents = upcomingEvents.slice(0, 3);

  return (
    <>
      <Container fluid className="p-0">
        {/* Navbar */}
        <Row className="g-0">
          <Col>
            <Navbar />
          </Col>
        </Row>

        {/* Hero Section */}
        <Row className="g-0">
          <Col className="home-hero p-4">
            <h2>Discover your next</h2>

            <h2 className="text-primary">experience</h2>

            <h6>
              Explore unforgettable events, workshops, and cultural experiences.
            </h6>

            <FormGroup className="hero-search mt-4">
              <Input
                type="text"
                placeholder="Search for events..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key == "Enter") {
                    setSearchValue(search.trim());
                  }
                }}
              />

              <Button
                color="primary"
                onClick={() => setSearchValue(search.trim())}
              >
                Search
              </Button>
            </FormGroup>
          </Col>
        </Row>

        {/* Event Cards */}
        <Container fluid className="p-4 bg-light">
          <Row className="align-items-center mb-3">
            <Col>
              <h4 className="mb-0">
                {searchValue != ""
                  ? "Search Results"
                  : "Upcoming Events in Oman"}
              </h4>
            </Col>

            <Col xs="auto">
              <Button tag={Link} to="/events" color="primary" outline size="sm">
                All Events
              </Button>
            </Col>
          </Row>

          {/* Loading */}
          {isLoading && (
            <div className="text-center p-4">
              <Spinner color="primary" />
            </div>
          )}

          {/* Error Message */}
          {isError && <Alert color="danger">{message}</Alert>}

          {/* No Events */}
          {!isLoading && !isError && homeEvents.length == 0 && (
            <Alert color="info">No upcoming events found.</Alert>
          )}

          {/* Display Events */}
          {!isLoading && !isError && (
            <Row className="g-3">
              {homeEvents.map((val) => {
                return (
                  <Col md="4" key={val._id}>
                    <Card className="h-100 border-0">
                      <CardImg
                        top
                        src={
                          val.EventPic ||
                          "https://placehold.co/600x300?text=Event"
                        }
                        alt={val.Title}
                        style={{
                          height: "160px",
                          objectFit: "cover",
                        }}
                      />

                      <CardBody>
                        <CardTitle tag="h6">{val.Title}</CardTitle>

                        <CardText className="small text-primary">
                          {val.Category}
                        </CardText>

                        <CardText className="small text-muted">
                          {val.Location}
                        </CardText>

                        <CardText className="small text-muted">
                          {formatDate(val.Date)}
                        </CardText>

                        <CardText className="small text-muted">
                          {formatTime(val.TimeStart)} -{" "}
                          {formatTime(val.TimeEnd)}
                        </CardText>

                        <Button
                          tag={Link}
                          to={`/EventDeatail?id=${val._id}`}
                          color="primary"
                          size="sm"
                          outline
                        >
                          View details
                        </Button>
                      </CardBody>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          )}
        </Container>
      </Container>
    </>
  );
}
