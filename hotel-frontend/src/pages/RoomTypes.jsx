import { useEffect, useState } from "react";
import axios from "../api/axios";
import { Link } from "react-router-dom";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";

const RoomTypes = () => {
  const [roomTypes, setRoomTypes] = useState([]);
  const [error, setError] =useState("");
    const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get("/room-types")
      .then((response) => {
        setRoomTypes(response.data);
      })
     .catch(() => {
        setError("Oops something went wrong");
      })
        .finally(()=>{setLoading(false);
    });
  }, []);

  return (
    <div>
        {loading && <Spinner />}

      {error && <Modal message={error} reset={() => setError("")} />}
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
        </div>
      ))}
       {error && <Modal message={error} reset={() => setError("")} />}
    </div>
  );
};

export default RoomTypes;

