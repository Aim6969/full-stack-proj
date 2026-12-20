import { Container, Row, Col, Nav, NavItem, NavLink } from "reactstrap";

import { MdOutlineEventNote } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { IoIosLogOut } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { logutUser } from "../../slice/UserSlice.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch, useSelector } from "react-redux";

import "../../CSs/Navbar.css";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get current user
  const { currentUser } = useSelector((state) => state.user);

  // Logout user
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
          <Nav className="navbar-links justify-content-center">
            <NavItem>
              <NavLink tag={Link} to="/home">
                Home
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink tag={Link} to="/events">
                Events
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink tag={Link} to="/mybooking">
                My Bookings
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink tag={Link} to="/dashboard">
                Dashboard
              </NavLink>
            </NavItem>
          </Nav>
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

              <span className="navbar-username">
                {currentUser.fullname || "My Profile"}
              </span>
            </Link>

            <button className="circle-btn btn-gold" onClick={handleLogout}>
              <IoIosLogOut size={20} className="navbar-arrow" />
            </button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
