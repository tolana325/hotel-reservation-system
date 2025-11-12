import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Modal from "../components/Modal";
import LoadingSpinner from "../components/Spinner";
import {
  isValidEmail,
  isValidDate,
  isValidNights,
  isValidRoomType,
} from "../utils/validation";

/**
 * ReservationEditCreate component
 * This page allows users to create a new reservation or edit an existing one.
 * It loads room types from the backend and validates the form before sending.
 */
const ReservationEditCreate = () => {
  // get id from the URL to know if editing
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  // form fields
  const [guestEmail, setGuestEmail] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [numberOfNights, setNumberOfNights] = useState("");
  const [roomTypeId, setRoomTypeId] = useState("");

  // state for room types list, loading, and errors
  const [roomTypes, setRoomTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  /**
   * useEffect runs when the page loads.
   * It fetches room types (always) and a reservation (if editing).
   */
  useEffect(() => {
    setLoading(true);
    // promise to get all room types
    const fetchRoomTypes = api.get("/room-types");

    // if editing, fetch reservation; otherwise return a resolved null promise
    const fetchReservation = isEditing
      ? api.get(`/reservations/${id}`)
      : Promise.resolve(null);

    // Promise.all waits for both promises to finish before continuing.
    Promise.all([fetchRoomTypes, fetchReservation])
      .then(([roomTypesResponse, reservationResponse]) => {
        setRoomTypes(roomTypesResponse.data);

        // if editing, fill in the existing reservation details
        if (reservationResponse) {
          const reservationData = reservationResponse.data;
          setGuestEmail(reservationData.guestEmail);
          setCheckInDate(reservationData.checkInDate);
          setNumberOfNights(reservationData.numberOfNights);
          setRoomTypeId(reservationData.roomTypeId);
        }
      })
      // if something goes wrong with either request, show error message
      .catch(() => setError("Oops something went wrong"))
      .finally(() => setLoading(false)); //stop loading spinner
  }, [id, isEditing]); // re-run if reservation id or editing mode changes

  /**
   * handleSubmit checks form inputs and sends POST or PUT request.
   * If form values are invalid, it shows error messages near inputs.
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // create a new error object
    const newErrors = {};

    // check each field and add error if invalid
    if (!isValidEmail(guestEmail)) {
      newErrors.guestEmail = "Must be a valid email";
    }

    if (!isValidDate(checkInDate)) {
      newErrors.checkInDate = "Date must be mm-dd-yyyy";
    }

    if (!isValidNights(numberOfNights)) {
      newErrors.numberOfNights = "Must be number greater than zero";
    }

    if (!isValidRoomType(roomTypeId)) {
      newErrors.roomTypeId = "Must select a room type";
    }

    // if there are any errors, stop and show them
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // clear errors and show loading spinner
    setErrors({});
    setLoading(true);

    // include user (logged in email) for backend
    const user = sessionStorage.getItem("email");

    // create object to send to backend
    const payload = {
      user,
      guestEmail,
      checkInDate,
      numberOfNights: Number(numberOfNights),
      roomTypeId: Number(roomTypeId),
    };

    // choose request type based on mode (edit or create)
    const request = isEditing
      ? api.put(`/reservations/${id}`, payload)
      : api.post("/reservations", payload);

    // send the request
    request
      .then(() => navigate("/reservations"))
      .catch(() => setError("Oops something went wrong"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="form-container">
      <div className="form-card">
        {/* show spinner while loading */}
        {loading && <LoadingSpinner />}
        {/* show modal when there is an error */}
        {error && <Modal message={error} reset={() => setError("")} />}

        <h2 className="text-center mb-4">
          {isEditing ? "Edit Reservation" : "Create Reservation"}
        </h2>

        {/* noValidate disables browser’s default validation */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Guest Email</label>
            <input
              type="email"
              className="form-control"
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
            />
            {errors.guestEmail && (
              <p className="text-danger small">{errors.guestEmail}</p>
            )}
          </div>

          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Check-In Date</label>
            <input
              type="text"
              className="form-control"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
            />
            {errors.checkInDate && (
              <p className="text-danger small">{errors.checkInDate}</p>
            )}
          </div>

          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Number of Nights</label>
            <input
              type="number"
              className="form-control"
              value={numberOfNights}
              onChange={(e) => setNumberOfNights(e.target.value)}
            />
            {errors.numberOfNights && (
              <p className="text-danger small">{errors.numberOfNights}</p>
            )}
          </div>

          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Room Type</label>
            <select
              className="form-select"
              value={roomTypeId}
              onChange={(e) => setRoomTypeId(e.target.value)}
            >
              <option value="">Select a Room Type</option>
              {roomTypes
                .filter((t) => t.active)
                .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
            </select>
            {errors.roomTypeId && (
              <p className="text-danger small">{errors.roomTypeId}</p>
            )}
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

export default ReservationEditCreate;
