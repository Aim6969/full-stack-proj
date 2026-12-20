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
  Label,
  Form,
  Alert,
  Spinner,
} from "reactstrap";

import Navbar from "../componts/navbar.jsx";
import { getEventsThunk } from "../../slice/EventsSlice.jsx";
import { CATEGORIES } from "../../data/events.js";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/Home.css";

export default function Events() {
  const dispatch = useDispatch();

  const { publicEvents, isLoading, isError, message } = useSelector(
    (state) => state.events,
  );

  const [city, setCity] = useState("All");
  const [category, setCategory] = useState("All");
  const [date, setDate] = useState("");

  // Get approved events
  useEffect(() => {
    dispatch(getEventsThunk());
  }, [dispatch]);

  // Filter events
  let filteredEvents = publicEvents;

  // Filter by city
  if (city != "All") {
    filteredEvents = filteredEvents.filter((event) => event.Location == city);
  }

  // Filter by category
  if (category != "All") {
    filteredEvents = filteredEvents.filter(
      (event) => event.Category == category,
    );
  }

  // Filter by date
  if (date != "") {
    filteredEvents = filteredEvents.filter((event) => event.Date == date);
  }

  // Sort events by date
  filteredEvents = [...filteredEvents].sort((a, b) =>
    a.Date.localeCompare(b.Date),
  );

  // Clear filters
  const clearFilters = () => {
    setCity("All");
    setCategory("All");
    setDate("");
  };

  return (
    <Container fluid className="p-0">
      {/* Navbar */}
      <Row className="g-0">
        <Col>
          <Navbar variant="guest" />
        </Col>
      </Row>

      <Row className="g-0 bg-light min-vh-100">
        {/* Filters Sidebar */}
        <Col md="2" className="p-4 bg-white">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="mb-0">Filters</h5>

            <Button color="link" size="sm" onClick={clearFilters}>
              Clear all
            </Button>
          </div>

          <Form>
            {/* City Filter */}
            <FormGroup className="mb-4">
              <Label className="fw-bold small">City</Label>

              <Input
                type="select"
                name="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                <option value="All">All Cities</option>
                <option value="Muscat">Muscat</option>
                <option value="Salalah">Salalah</option>
                <option value="Nizwa">Nizwa</option>
                <option value="Sur">Sur</option>
                <option value="Sohar">Sohar</option>
                <option value="Al Khaburah">Al Khaburah</option>
                <option value="Barka">Barka</option>
                <option value="Ibri">Ibri</option>
              </Input>
            </FormGroup>

            {/* Category Filter */}
            <FormGroup className="mb-4">
              <Label className="fw-bold small">Category</Label>

              <FormGroup check>
                <Input
                  type="radio"
                  name="category"
                  value="All"
                  checked={category == "All"}
                  onChange={(e) => setCategory(e.target.value)}
                />

                <Label check>All Categories</Label>
              </FormGroup>

              {CATEGORIES.map((val) => (
                <FormGroup check key={val}>
                  <Input
                    type="radio"
                    name="category"
                    value={val}
                    checked={category == val}
                    onChange={(e) => setCategory(e.target.value)}
                  />

                  <Label check>{val}</Label>
                </FormGroup>
              ))}
            </FormGroup>

            {/* Date Filter */}
            <FormGroup className="mb-4">
              <Label className="fw-bold small">Date</Label>

              <Input
                type="date"
                name="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </FormGroup>
          </Form>
        </Col>

        {/* Events Content */}
        <Col md="10" className="p-4">
          {/* Page Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2>{city == "All" ? "All Events" : `Events in ${city}`}</h2>

              <p className="text-muted">Discover upcoming events in Oman.</p>
            </div>

            <div className="text-muted small">Sort by: Date</div>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="text-center p-5">
              <Spinner color="primary" />
            </div>
          )}

          {/* Error Message */}
          {isError && <Alert color="danger">{message}</Alert>}

          {/* No Events */}
          {!isLoading && !isError && filteredEvents.length == 0 && (
            <Alert color="info">No events found.</Alert>
          )}

          {/* Event Cards */}
          {!isLoading && !isError && (
            <Row className="g-4">
              {filteredEvents.map((val) => (
                <Col md="4" key={val._id}>
                  <Card className="h-100 shadow-sm">
                    {/* Event Image */}
                    <CardImg
                      top
                      src={
                        val.EventPic ||
                        "https://placehold.co/600x300?text=Event"
                      }
                      alt={val.Title}
                      style={{
                        height: "180px",
                        objectFit: "cover",
                      }}
                    />

                    <CardBody>
                      {/* Event Category */}
                      <p className="text-primary small mb-2">{val.Category}</p>

                      {/* Event Name */}
                      <CardTitle tag="h5">{val.Title}</CardTitle>

                      {/* Event Information */}
                      <CardText className="text-muted small">
                        Location: {val.Location}
                      </CardText>

                      <CardText className="text-muted small">
                        Date: {val.Date}
                      </CardText>

                      <CardText className="text-muted small">
                        Time: {val.TimeStart} - {val.TimeEnd}
                      </CardText>

                      {/* Event Details Button */}
                      <Button
                        color="primary"
                        size="sm"
                        outline
                        tag={Link}
                        to={`/EventDeatail?id=${val._id}`}
                      >
                        View Details
                      </Button>
                    </CardBody>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Col>
      </Row>
    </Container>
  );
}
