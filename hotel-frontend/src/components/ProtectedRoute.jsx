import { Navigate } from "react-router-dom";

/**
 * ProtectedRoute component
 * Restricts access to certain routes unless user is logged in.
 */
const ProtectedRoute = ({ loggedIn, children }) => {
  if (!loggedIn) {
    return <Navigate to="/" replace />;
  }
  return children;
};

export default ProtectedRoute;
