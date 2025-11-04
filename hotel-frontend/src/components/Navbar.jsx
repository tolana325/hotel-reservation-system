import { NavLink, Link } from "react-router-dom";

const NavBar = ({ loggedIn, login, logout }) => {
  return (
    <nav>
      <h2>Hotel Bookings</h2>

      {loggedIn ? (
        <>
          <NavLink to="/reservations">
            Reservations
          </NavLink>

          <NavLink to="/room-types">
            Room Types
          </NavLink>

          <Link to="/login" onClick={logout}>
            Logout
          </Link>
        </>
      ) : (
        <Link to="/login" onClick={login}>
          Login
        </Link>
      )}
    </nav>
  );
};

export default NavBar;


