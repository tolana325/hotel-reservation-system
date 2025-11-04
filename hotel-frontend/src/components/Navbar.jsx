
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <Link to="/login">Login</Link>
      <Link to="/reservations">Reservations</Link>
      <Link to="/room-types">Room Types</Link>
    </nav>
  );
};

export default Navbar;
