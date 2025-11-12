import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import Modal from "../components/Modal";
import LoadingSpinner from "../components/Spinner";
import Card from "../components/Card";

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
    <div className="container mt-4">
      {loading && <LoadingSpinner />}
      {error && <Modal message={error} reset={() => setError("")} />}

      <h2 className="text-center mb-4">Room Types</h2>

      <Link to="/room-types/create">
        <button className="btn btn-primary px-4 mb-4">Create</button>
      </Link>

      <div className="card-grid">
        {roomTypes.map((room) => (
          <Card key={room.id}>
            <p>Room Type: {room.name}</p>
            <p>Description: {room.description}</p>
            <p>Rate: ${room.rate}</p>
            <p>Active Status: {room.active ? "Yes" : "No"}</p>

            <div className="d-flex justify-content-center mt-3">
              <Link to={`/room-types/edit/${room.id}`}>
                <button className="btn btn-primary">Edit</button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default RoomTypes;
