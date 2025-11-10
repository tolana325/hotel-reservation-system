import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api/axios";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";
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
    <div>
      {loading && <Spinner />}
      {error && <Modal message={error} reset={() => setError("")} />}

      <h2>{isEditing ? "Edit Room Type" : "Create Room Type"}</h2>

      {/* noValidate disables browser default validation */}
      <form onSubmit={handleSubmit} noValidate>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p>{errors.name}</p>}

        <label>Description:</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Rate:</label>
        <input
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />
        {errors.rate && <p>{errors.rate}</p>}

        <label>Active:</label>
        <input
          type="checkbox"
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
        />

        <button type="submit">{isEditing ? "Update" : "Create"}</button>
      </form>
    </div>
  );
};

export default RoomTypeEditCreate;
