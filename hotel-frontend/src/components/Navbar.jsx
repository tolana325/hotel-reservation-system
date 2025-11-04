import { NavLink, Link } from "react-router-dom";

const NavBar = ({ loggedIn, role, logout }) => {
  return (
    <nav>
      <h1>Hotel Bookings</h1>

      {loggedIn && (
        <>
          <NavLink to="/reservations">Reservations</NavLink>

          {role === "manager" && (
            <NavLink to="/room-types">Room Types</NavLink>
          )}

          <Link to="/" onClick={logout}>
            Logout
          </Link>
        </>
      )}
    </nav>
  );
};

export default NavBar;
