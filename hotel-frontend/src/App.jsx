import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import Login from "./pages/Login";
import Reservations from "./pages/Reservations";
import ReservationEditCreate from "./pages/ReservationEditCreate";
import RoomTypes from "./pages/RoomTypes";
import RoomTypesEditCreate from "./pages/RoomTypeEditCreate";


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
        <Route path="/reservations/create" element={<ReservationEditCreate />} />
        <Route path="/reservations/edit/:id" element={<ReservationEditCreate/>} />

       <Route path="/room-types" element={<RoomTypes />} />
<Route path="/room-types/create" element={<RoomTypesEditCreate />} />
<Route path="/room-types/edit/:id" element={<RoomTypesEditCreate />} />

      </Routes>
    </Router>
  );
};

export default App;
