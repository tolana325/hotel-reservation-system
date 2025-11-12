import Spinner from "react-bootstrap/Spinner";

/**
 * ProtectedRoute component
 * Restricts access to certain routes unless user is logged in.
 */
const LoadingSpinner = () => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <Spinner
        animation="border"
        style={{
          width: "3rem",
          height: "3rem",
          color: "#395a6f",
        }}
      />
    </div>
  );
};

export default LoadingSpinner;
