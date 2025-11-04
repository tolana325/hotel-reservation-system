import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import Login from "./pages/Login";
import Reservations from "./pages/Reservations";
import RoomTypes from "./pages/RoomTypes";

const App = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const storedRole = sessionStorage.getItem("userRole");
    if (storedRole) {
      setRole(storedRole);
      setLoggedIn(true);
    }
  }, []);

  const handleLogin = (userRole) => {
    sessionStorage.setItem("userRole", userRole);
    setRole(userRole);
    setLoggedIn(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("userRole");
    setRole(null);
    setLoggedIn(false);
  };

  return (
    <Router>
      <NavBar loggedIn={loggedIn} role={role} logout={handleLogout} />
      <Routes>
        <Route path="/" element={<Login onLogin={handleLogin} />} />
<Route path="/login" element={<Login onLogin={handleLogin} />} />

        <Route path="/reservations" element={<Reservations />} />
        <Route path="/room-types" element={<RoomTypes />} />
      </Routes>
    </Router>
  );
};

export default App;
