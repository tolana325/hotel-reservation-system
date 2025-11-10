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
    e.preventDefault();// stop page reload
    setError(""); // clear previous error

    try {
      const response = await api.post("/login", { email, password });

      if (response.data && response.data.token) {
        sessionStorage.setItem("token", response.data.token);
        sessionStorage.setItem("email", email);
        const role = email.includes("manager") ? "manager" : "employee";
        sessionStorage.setItem("userRole", role);

        await onLogin(role);
        navigate("/reservations");
      } else {
        setError("Invalid email or password");
      }
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
