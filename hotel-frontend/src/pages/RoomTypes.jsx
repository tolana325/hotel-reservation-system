import { useEffect, useState } from "react";
import axios from "../api/axios";
import { Link } from "react-router-dom";
import Modal from "../components/Modal";

const RoomTypes = () => {
  const [roomTypes, setRoomTypes] = useState([]);
  const [error, setError] =useState("");

  useEffect(() => {
    axios
      .get("/room-types")
      .then((response) => {
        setRoomTypes(response.data);
      })
     .catch(() => {
        setError("Oops something went wrong");
      });
  }, []);

  const handleDelete = (id) => {
    axios
      .delete(`/room-types/${id}`)
      .then(() => {
        setRoomTypes((prev) => prev.filter((r) => r.id !== id));
      })
       .catch(() => setError("Oops something went wrong"));
  };

  return (
    <div>
      <h2>Room Types</h2>

      <Link to="/room-types/create">
        <button>Create</button>
      </Link>

      {roomTypes.map((room) => (
        <div key={room.id}>
          <p>Name: {room.name}</p>
          <p>Description: {room.description}</p>
          <p>Rate: ${room.rate}</p>
          <p>Active: {room.active ? "Yes" : "No"}</p>

          <Link to={`/room-types/edit/${room.id}`}>
            <button>Edit</button>
          </Link>

          <button onClick={() => handleDelete(room.id)}>Delete</button>
        </div>
      ))}
       {error && <Modal message={error} reset={() => setError("")} />}
    </div>
  );
};

export default RoomTypes;

