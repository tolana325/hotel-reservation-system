import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Reservations from "./pages/Reservations";
import ReservationEditCreate from "./pages/ReservationEditCreate";
import RoomTypes from "./pages/RoomTypes";
import RoomTypeEditCreate from "./pages/RoomTypeEditCreate";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";

/**
 * App component
 * This is the main part of the frontend app.
 * It connects all pages, handles login state, and shows the right routes.
 */
const App = () => {
  // state for login status and user role
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState(null);

  /**
   * Runs once when the app loads.
   * It checks if the user was already logged in before (in sessionStorage).
   */
  useEffect(() => {
    const storedRole = sessionStorage.getItem("userRole");
    if (storedRole) {
      setRole(storedRole);
      setLoggedIn(true);
    }
  }, []);

  /**
   * Saves user role after login and sets user as logged in.
   * @param {string} userRole - "manager" or "employee"
   */
  const handleLogin = (userRole) => {
    sessionStorage.setItem("userRole", userRole);
    setRole(userRole);
    setLoggedIn(true);
  };

  /**
   * Removes login data when user logs out.
   */
  const handleLogout = () => {
    sessionStorage.removeItem("userRole");
    setRole(null);
    setLoggedIn(false);
  };

  return (
    <Router>
      {/* show Navbar on all pages */}
      {loggedIn && (
        <Navbar loggedIn={loggedIn} role={role} logout={handleLogout} />
      )}
      <Routes>
        {/* Login route */}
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

        {/* Reservations routes */}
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

        {/* Room Types routes */}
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
              <RoomTypeEditCreate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/room-types/edit/:id"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <RoomTypeEditCreate />
            </ProtectedRoute>
          }
        />

        {/* 404 route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
