import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Modal from "../components/Modal";
import LoadingSpinner from "../components/Spinner";
import Card from "../components/Card";

/**
 * Reservations component
 * Displays all hotel reservations and allows editing or deleting them.
 * Also loads room types to show names and calculate total cost.
 */
const Reservations = () => {
  // state for reservations list, room types, error message, and loading status
  const [reservations, setReservations] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  /**
   * useEffect runs once when the page loads.
   * It fetches both reservations and room types from the backend.
   */
  useEffect(() => {
    setLoading(true);

    Promise.all([api.get("/reservations"), api.get("/room-types")])
      .then(([reservationsResponse, roomTypesResponse]) => {
        setReservations(reservationsResponse.data);
        setRoomTypes(roomTypesResponse.data);
      })
      .catch(() => {
        setError("Oops something went wrong");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  /**
   * Deletes a reservation by ID and updates the list.
   * @param {number} id - The reservation ID to delete.
   */
  const handleDelete = (id) => {
    api.delete(`/reservations/${id}`).then(() => {
      // remove deleted reservation from local state
      setReservations((previousReservations) =>
        previousReservations.filter((reservation) => reservation.id !== id)
      );
    });
  };

  /**
   * Finds and returns the name of a room type by its ID.
   * @param {number} id - The ID of the room type.
   * @returns {string} The room type name or an empty string if not found.
   */
  const getRoomTypeName = (id) => {
    const type = roomTypes.find((type) => type.id === id);
    return type ? type.name : "";
  };

  /**
   * Calculates the total cost for a reservation.
   * @param {object} reservation - The reservation object.
   * @returns {number|string} Total cost or empty string if not found.
   */
  const getTotalCost = (reservation) => {
    const type = roomTypes.find((type) => type.id === reservation.roomTypeId);
    return reservation.numberOfNights * type.rate;
  };

   return (
    <div className="container mt-4">
      {/* Spinner shows while data is loading */}
      {loading && <LoadingSpinner />}

      {/* Modal shows when there is a server error */}
      {error && <Modal message={error} reset={() => setError("")} />}

      <h2 className="text-center mb-4">Reservations</h2>

      {/* Button to go to the Create Reservation page */}
      <Link to="/reservations/create">
        <button className="btn btn-primary px-4 mb-4">Create</button>
      </Link>

      {/* Cards grid */}
      <div className="card-grid">
        {reservations.map((reservation) => (
          <Card key={reservation.id}>
            <p>Guest Email: {reservation.guestEmail}</p>
            <p>Room Type: {getRoomTypeName(reservation.roomTypeId)}</p>
            <p>Check-In Date: {reservation.checkInDate}</p>
            <p>Nights: {reservation.numberOfNights}</p>
            <p>Total Cost: ${getTotalCost(reservation)}</p>

            {/* Edit and Delete buttons */}
            <div className="d-flex justify-content-center gap-2 mt-3">
              <Link to={`/reservations/edit/${reservation.id}`}>
                <button className="btn btn-primary px-4">Edit</button>
              </Link>
              <button
                className="btn btn-danger px-4"
                onClick={() => handleDelete(reservation.id)}
              >
                Delete
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Reservations;
