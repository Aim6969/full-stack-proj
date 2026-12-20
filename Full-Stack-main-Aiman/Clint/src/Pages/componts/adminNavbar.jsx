import { Container, Row, Col, Nav, NavItem, NavLink } from "reactstrap";

import { MdOutlineEventNote, MdNotificationsNone } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { IoIosLogOut } from "react-icons/io";
import { FaChevronDown } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logutUser } from "../../slice/UserSlice.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/Navbar.css";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useSelector((state) => state.user);

  const handleLogout = () => {
    dispatch(logutUser());
    navigate("/login", { replace: true });
  };
  return (
    <Container fluid className="event-navbar ">
      <Row className="align-items-center">
        {/* LOGO */}
        <Col md="3">
          <div className="d-flex align-items-center gap-2">
            <div className="navbar-logo">
              <MdOutlineEventNote size={22} color="white" />
            </div>

            <h3 className="navbar-title mb-0">EventHub</h3>
          </div>
        </Col>

        {/* NAVIGATION */}
        <Col md="6">
          {/* <Nav className="navbar-links justify-content-center">
            <NavItem>
              <NavLink href="/home">Home</NavLink>
            </NavItem>

            <NavItem>
              <NavLink href="/events">Events</NavLink>
            </NavItem>

            <NavItem>
              <NavLink href="/mybooking">My Bookings</NavLink>
            </NavItem>

            <NavItem>
              <NavLink href="/dashboard">Dashboard</NavLink>
            </NavItem>
          </Nav> */}
        </Col>

        {/* PROFILE */}
        <Col md="3">
          <div className="d-flex align-items-center justify-content-end gap-3">
            <Link
              to="/profile"
              className="navbar-profile d-flex align-items-center gap-2"
            >
              <div className="navbar-avatar">
                <CgProfile size={20} />
              </div>

              <span className="navbar-username">{currentUser.name || "My Profile"}</span>
            </Link>
            <button type="button" className="circle-btn btn-gold" onClick={handleLogout} aria-label="Log out">
              <IoIosLogOut size={20} className="navbar-arrow" />
            </button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
