import { NavLink, Link } from "react-router-dom";
import { navLinkStyle } from "../utils/nav";
/**
 * NavBar component
 * Displays the navigation bar at the top of the app.
 * Shows different links depending on whether the user is logged in and their role.
 *
 * @param {boolean} loggedIn - true if the user is logged in
 * @param {string} role - the user role ('manager' or 'employee')
 * @param {function} logout - function to log the user out
 */
const NavBar = ({ loggedIn, role, logout }) => {
  return (
    <nav>
      {/* Always show the company name */}
      <h1>Hotel Bookings</h1>

      {/* If the user is logged in, show the navigation links */}
      {loggedIn && (
        <>
          {/* Link to Reservations page */}
          <NavLink to="/reservations" style={navLinkStyle}>Reservations</NavLink>

          {/* Show Room Types link only for manager*/}
          {role === "manager" && <NavLink to="/room-types" style={navLinkStyle}>Room Types</NavLink>}

          {/* Logout link — calls logout function and redirects to login page */}
          <Link to="/" onClick={logout}>
            Logout
          </Link>
        </>
      )}
    </nav>
  );
};

export default NavBar;
