import { Nav, NavItem, NavLink } from "reactstrap";
import { MdOutlineConfirmationNumber } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/MyBookings.css";
export default function MyAccountBar() {
  const location = useLocation();

  return (
    <div className="my-account-bar p-3">
      <h6 className="mb-3">My account</h6>

      <Nav vertical className="account-links">
        <NavItem>
          <NavLink
            href="/mybooking"
            className={location.pathname === "/mybooking" ? "active" : ""}
          >
            <MdOutlineConfirmationNumber size={18} />
            My Bookings
          </NavLink>
        </NavItem>

        {/* <NavItem>
          <NavLink
            href="/profile"
            className={location.pathname === "/profile" ? "active" : ""}
          >
            <CgProfile size={18} />
            My Profile
          </NavLink>
        </NavItem> */}
      </Nav>
    </div>
  );
}
