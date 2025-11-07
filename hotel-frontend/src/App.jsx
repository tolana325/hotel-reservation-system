import { BrowserRouter as Router, Routes, Route,Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Reservations from "./pages/Reservations";
import ReservationEditCreate from "./pages/ReservationEditCreate";
import RoomTypes from "./pages/RoomTypes";
import RoomTypesEditCreate from "./pages/RoomTypeEditCreate";
import ProtectedRoute from "./components/ProtectedRoute";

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
      <Navbar loggedIn={loggedIn} role={role} logout={handleLogout} />

      <Routes>
        <Route
          path="/"
          element={
          loggedIn ? (
        <Navigate to="/reservations" replace />
      ) : (
        <Login onLogin={handleLogin} />
      )
    }
  />

        <Route
          path="/reservations"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <Reservations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reservations/create"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <ReservationEditCreate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reservations/edit/:id"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <ReservationEditCreate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/room-types"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <RoomTypes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/room-types/create"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <RoomTypesEditCreate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/room-types/edit/:id"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <RoomTypesEditCreate />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
