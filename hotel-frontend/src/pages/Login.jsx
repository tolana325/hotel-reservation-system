import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

/**
 * Login component
 * Shows a login form with email and password.
 * When user logs in, it saves the token and user role in sessionStorage.
 * Then it navigates to the Reservations page.
 */
const Login = ({ onLogin }) => {
  // state for user email, password, and error message
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // hook to navigate to another page
  const navigate = useNavigate();

  /**
   * Handles form submission.
   * Sends login request to backend and saves token.
   * Redirects user to /reservations if login is successful.
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // stop page reload
    setError(""); // clear previous error

    try {
      // send POST request to login endpoint
      const response = await api.post("/login", { email, password });

      // check if a token is in response
      if (response.data && response.data.token) {
        // save token, user email and role to sessionStorage
        sessionStorage.setItem("token", response.data.token);
        sessionStorage.setItem("email", email);
        const role = email.includes("manager") ? "manager" : "employee";
        sessionStorage.setItem("userRole", role);

        // update parent state and navigate
        await onLogin(role);
        navigate("/reservations");
      } else {
        // if backend returns no token, show error
        setError("Invalid email or password");
      }
    } catch {
      // if request fails, show error message
      setError("Invalid email or password");
    }
  };

  /**
   * Renders the login form.
   * Shows an error message if login fails.
   */
  return (
    <div className="form-container">
      <div className="form-card" style={{ width: "350px" }}>
        <h2 className="text-center mb-4 text-danger fw-bold">Login</h2>

        {error && (
          <p className="text-danger text-center fw-semibold">{error}</p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Email:</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Password:</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="d-grid">
            <button type="submit" className="btn btn-primary">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
