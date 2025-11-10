import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";

/**
 * RoomTypes component
 * Displays all room types for managers.
 * Each room type shows its name, description, rate, and active status.
 * Managers can also create or edit room types.
 */
const RoomTypes = () => {
  // state for room types list, loading, and error
  const [roomTypes, setRoomTypes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  /**
   * useEffect runs when the page loads.
   * It fetches all room types from the backend API.
   */
  useEffect(() => {
    setLoading(true);
    api
      .get("/room-types")
      .then((response) => setRoomTypes(response.data))
      .catch(() => setError("Oops something went wrong"))
      .finally(() => setLoading(false));
  }, []);

  /**
   * Renders the list of room types with edit buttons.
   * Displays spinner during loading and error modal if needed.
   */
  return (
    <div>
      {loading && <Spinner />}

      {error && <Modal message={error} reset={() => setError("")} />}
      <h2>Room Types</h2>

      <Link to="/room-types/create">
        <button>Create</button>
      </Link>
      {Array.isArray(roomTypes) &&
        roomTypes.map((room) => (
          <div key={room.id}>
            <p>Room Type: {room.name}</p>
            <p>Description: {room.description}</p>
            <p>Rate: ${room.rate}</p>
            <p>Active Status: {room.active ? "Yes" : "No"}</p>
            <Link to={`/room-types/edit/${room.id}`}>
              <button>Edit</button>
            </Link>
          </div>
        ))}
    </div>
  );
};

export default RoomTypes;
