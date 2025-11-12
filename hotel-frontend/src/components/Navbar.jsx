import { NavLink, Link } from "react-router-dom";
/**
 * NavBar component
 * Displays the navigation bar at the top of the app.
 * Shows different links depending on whether the user is logged in and their role.
 */
const NavBar = ({ loggedIn, role, logout }) => {
  return (
    <nav className="navbar navbar-expand bg-light border-bottom shadow-sm">
      <div className="container-fluid px-4 d-flex justify-content-between align-items-center">
        {/* Always show the company name */}
        <h1 className="navbar-brand text-danger fw-bold fs-3">
          Hotel Bookings
        </h1>

        {/* If the user is logged in, show the navigation links */}
        {loggedIn && (
          <ul className="navbar-nav ms-auto d-flex flex-row gap-4">
            {/* Link to Reservations page */}
            <li className="nav-item">
              <NavLink to="/reservations" className="nav-link">
                Reservations
              </NavLink>
            </li>

            {/* Show Room Types link only for manager*/}
            {role === "manager" && (
              <li className="nav-item">
                <NavLink to="/room-types" className="nav-link ">
                  Room Types
                </NavLink>
              </li>
            )}

            {/* Logout link — calls logout function and redirects to login page */}
            <li className="nav-item">
              <Link to="/" onClick={logout} className="nav-link ">
                Logout
              </Link>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
