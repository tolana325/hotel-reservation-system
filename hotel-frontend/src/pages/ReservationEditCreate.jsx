import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";

const ReservationEditCreate = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
   const isEditing = Boolean(id);

  const [reservation, setReservation] = useState({
    guestEmail: "",
    checkInDate: "",
    numberOfNights: 0,
    roomType: "",
  });

  const [roomTypes, setRoomTypes] = useState([]);
 const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    axios.get("/room-types")
     .then((response) => setRoomTypes(response.data))
      .catch(() => setError("Oops something went wrong"))
      .finally(() => setLoading(false));

    if (id) {
        setLoading(true);

      axios.get(`/reservations/${id}`)
     .then((response) => setReservation(response.data))
        .catch(() => setError("Oops something went wrong"))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReservation((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
      setLoading(true);

    if (id) {
      axios.put(`/reservations/${id}`, reservation)
      .then(() => 
        navigate("/reservations"))
    .catch(() => setError("Oops something went wrong"))
        .finally(() => setLoading(false));
    } else {
      axios.post("/reservations", reservation)
       .then(() => navigate("/reservations"))
        .catch(() => setError("Oops something went wrong"))
        .finally(() => setLoading(false));
    }
  };

  return (
    <div>
          {loading && <Spinner />}
      {error && <Modal message={error} reset={() => setError("")} />}
        
      <h2>{id ? "Edit Reservation" : "Create Reservation"}</h2>

      <form onSubmit={handleSubmit}>
        <label>Email:</label>
        <input
          type="email"
          name="guestEmail"
          value={reservation.guestEmail}
          onChange={handleChange}
          required
        />

        <label>Check-In Date:</label>
        <input
          type="text"
          name="checkInDate"
          value={reservation.checkInDate}
          onChange={handleChange}
          required
        />

        <label>Number of Nights:</label>
        <input
          type="number"
          name="numberOfNights"
          value={reservation.numberOfNights}
          onChange={handleChange}
          required
        />

        <label>Room Type:</label>
        <select
          name="roomType"
          value={reservation.roomType}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Room Type --</option>
          {roomTypes
            .filter((type) => type.active === true)
            .map((type) => (
              <option key={type.id} value={type.name}>
                {type.name}
              </option>
            ))}
        </select>

        <button type="submit">{id ? "Update" : "Create"}</button>
      </form>
    </div>
  );
};

export default ReservationEditCreate;
