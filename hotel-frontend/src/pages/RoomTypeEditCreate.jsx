import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api/axios";
import Modal from "../components/Modal";
import LoadingSpinner from "../components/Spinner";
import { isValidName, isValidRate } from "../utils/validation";

/**
 * RoomTypeEditCreate component
 * This page allows a manager to create or edit room type.
 * It validates name and rate before saving data to the backend.
 * Shows a loading spinner and modal error message if needed.
 */
const RoomTypeEditCreate = () => {
  // Get the room type ID from the URL (if editing)
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id); // True if there is an ID → Edit mode, otherwise → Create mode

  // State variables for the form inputs
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [rate, setRate] = useState("");
  const [active, setActive] = useState(true);

  // State for form errors, general error, and loading spinner
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  /**
   * useEffect runs only if editing.
   * It loads the selected room type data and fills the form.
   */
  useEffect(() => {
    if (isEditing) {
      setLoading(true);

      // Fetch the existing room type data by ID
      api
        .get(`/room-types/${id}`)
        .then((response) => {
          const data = response.data;
          // Fill form fields with data from backend
          setName(data.name);
          setDescription(data.description);
          setRate(data.rate);
          setActive(data.active);
        })
        // If request fails → show error message
        .catch(() => setError("Oops something went wrong"))
        // Stop the spinner after request is done
        .finally(() => setLoading(false));
    }
  }, [id, isEditing]);

  /**
   * Handles form submission.
   * Validates input fields and sends data to backend (POST or PUT).
   * @param {Event} e - Form submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload

    const newErrors = {};

    // Validate each input field
    if (!isValidName(name)) {
      newErrors.name = "Must be at least 3 characters";
    }

    if (!isValidRate(rate)) {
      newErrors.rate = "Must be number greater than zero";
    }

    // If any errors found → show messages
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    // Clear previous errors and start spinner
    setErrors({});
    setLoading(true);

    // Create the object (payload) to send to backend
    const payload = {
      name,
      description,
      rate: Number(rate),
      active,
    };

    // Use PUT for editing or POST for creating a new room type
    const request = isEditing
      ? api.put(`/room-types/${id}`, payload)
      : api.post("/room-types", payload);

    // Send request to backend
    request
      .then(() => navigate("/room-types")) // Redirect after success
      .catch(() => setError("Oops something went wrong")) // Show error if failed
      .finally(() => setLoading(false)); // Stop spinner
  };

  /**
   * Returns the full form for creating or editing room type.
   * Shows spinner while loading, and modal if there is an error.
   */
  return (
    <div className="form-container">
      <div className="form-card">
        {loading && <LoadingSpinner />}
        {error && <Modal message={error} reset={() => setError("")} />}

        <h2 className="text-center mb-4">
          {isEditing ? "Edit Room Type" : "Create Room Type"}
        </h2>

        {/* noValidate disables browser default validation */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Room Type Name</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <p className="text-danger small">{errors.name}</p>}
          </div>

          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Description</label>
            <textarea
              className="form-control"
              rows="2"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Rate</label>
            <input
              type="number"
              className="form-control"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
            {errors.rate && <p className="text-danger small">{errors.rate}</p>}
          </div>

          <div className="mb-3 text-start d-flex align-items-center gap-2">
            <input
              type="checkbox"
              className="form-check-input"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
            />
            <label className="form-check-label fw-semibold">Active</label>
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary">
              {isEditing ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RoomTypeEditCreate;
