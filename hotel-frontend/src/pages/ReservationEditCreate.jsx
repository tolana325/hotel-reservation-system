import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";
import {
  isValidEmail,
  isValidDate,
  isValidNights,
  isValidRoomType,
} from "../utils/validation";



const ReservationEditCreate = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
   const isEditing = Boolean(id);

  const [guestEmail, setGuestEmail] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [numberOfNights, setNumberOfNights] = useState("");
  const [roomTypeId, setRoomTypeId] = useState("");

  const [roomTypes, setRoomTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});


  useEffect(() => {
  setLoading(true);

  const fetchRoomTypes = api.get("/room-types");
  const fetchReservation = isEditing ? api.get(`/reservations/${id}`) : Promise.resolve(null);

  Promise.all([fetchRoomTypes, fetchReservation])
    .then(([roomRes, resRes]) => {
      setRoomTypes(roomRes.data);

      if (resRes) {
        const data = resRes.data;
        setGuestEmail(data.guestEmail);
        setCheckInDate(data.checkInDate);
        setNumberOfNights(data.numberOfNights);
        setRoomTypeId(data.roomTypeId);
      }
    })
    .catch(() => setError("Oops something went wrong"))
    .finally(() => setLoading(false));
}, [id, isEditing]);




  const handleSubmit = (e) => {
    e.preventDefault();

 const newErrors = {};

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

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  setErrors({});
   setLoading(true);

   const user = sessionStorage.getItem("email");
const payload = {
  user, 
  guestEmail,
  checkInDate,
  numberOfNights: Number(numberOfNights),
  roomTypeId: Number(roomTypeId),
};



    const request = isEditing
      ? api.put(`/reservations/${id}`, payload)
      : api.post("/reservations", payload);

    request
      .then(() => navigate("/reservations"))
      .catch(() => setError("Oops something went wrong"))
      .finally(() => setLoading(false));
  };

  return (
    <div>
          {loading && <Spinner />}
      {error && <Modal message={error} reset={() => setError("")} />}
        
      <h2>{isEditing ? "Edit Reservation" : "Create Reservation"}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <label>Email:</label>
        <input
          type="email"
          value={guestEmail}
          onChange={(e) => setGuestEmail(e.target.value)}
        />
{errors.guestEmail && <p>{errors.guestEmail}</p>}

        <label>Check-In Date:</label>
        <input
          type="text"
          value={checkInDate}
          onChange={(e) => setCheckInDate(e.target.value)}          
        />
 {errors.checkInDate && <p>{errors.checkInDate}</p>}

        <label>Number of Nights:</label>
        <input
          type="number"          
          value={numberOfNights}
          onChange={(e) => setNumberOfNights(e.target.value)}        
        />
{errors.numberOfNights && <p>{errors.numberOfNights}</p>}

        <label>Room Type:</label>
        <select         
          value={roomTypeId}
           onChange={(e) => setRoomTypeId(e.target.value)}
        >
          <option value="">Select a Room Type</option>
          {roomTypes
            .filter((type) => type.active)

            .map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
        </select>
{errors.roomTypeId && <p>{errors.roomTypeId}</p>}

        <button type="submit">{isEditing ? "Update" : "Create"}</button>
      </form>
    </div>
  );
};

export default ReservationEditCreate;
