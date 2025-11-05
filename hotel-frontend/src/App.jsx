import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import Login from "./pages/Login";
import Reservations from "./pages/Reservations";
import RoomTypes from "./pages/RoomTypes";
import EditReservation from "./pages/EditReservation";
import CreateReservation from "./pages/CreateReservation";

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
        <Route
          path="/"
          element={
            loggedIn ? <Reservations /> : <Login onLogin={handleLogin} />
          }
        />

        <Route path="/reservations" element={<Reservations />} />
        <Route path="/reservations/create" element={<CreateReservation />} />
        <Route path="/reservations/edit/:id" element={<EditReservation />} />

        <Route path="/room-types" element={<RoomTypes />} />
      </Routes>
    </Router>
  );
};

export default App;
