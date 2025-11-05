import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "../api/axios";

const EditReservation = () => {
const { id } = useParams(); 

    const [reservation, setReservation] = useState({
  guestEmail: "",
  roomType: "",
  checkInDate: "",
  numberOfNights: 0
});
const [roomTypes, setRoomTypes] = useState([]); 


useEffect(() => {
  axios.get(`/reservations/${id}`).then((response) => {
    setReservation(response.data);
  });

  axios.get("/room-types").then((response) => {
      setRoomTypes(response.data);
    });
  }, [id]);


 const handleChange = (e) => {
    const { name, value } = e.target;
    setReservation((prev) => ({ ...prev, [name]: value }));
  };

 const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`/reservations/${id}`, reservation);
  };

  return (
    <div>
      <h2>Edit Reservation</h2>

      <form onSubmit={handleSubmit}>
        <label>Email:</label>
        <input
          type="email"
          name="guestEmail"
          value={reservation.guestEmail}
          onChange={handleChange}
        />
 <label>Check-In Date:</label>
        <input
          type="text"
          name="checkInDate"
          value={reservation.checkInDate}
          onChange={handleChange}
        />

 <label>Number of Nights:</label>
        <input
          type="number"
          name="numberOfNights"
          value={reservation.numberOfNights}
          onChange={handleChange}
        />

        <label>Room Type:</label>
        <select
           name="roomType"
          value={reservation.roomType}
          onChange={handleChange}
        >
          <option value="">-- Select Room Type --</option>
          {roomTypes.map((type) => (
            <option key={type.id} value={type.name}>
              {type.name}
            </option>
          ))}
        </select>

        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default EditReservation;