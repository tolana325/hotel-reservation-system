import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "../api/axios";

const RoomTypesEditCreate = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [roomType, setRoomType] = useState({
    name: "",
    description: "",
    rate: "",
    active: true,
  });

  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEditing) {
      axios
        .get(`/room-types/${id}`)
        .then((response) => setRoomType(response.data))
      .catch(() => setError("Oops something went wrong"));
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRoomType((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

      if (id) {
      axios.put(`/room-types/${id}`, roomType).then(() => {
        navigate("/room-types");
      });
    } else {
      axios.post("/room-types", roomType).then(() => {
        navigate("/room-types");
      });
    }
  };

  return (
    <div>
      <h2>{id ? "Edit Room Type" : "Create Room Type"}</h2>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={roomType.name}
          onChange={handleChange}
        />

        <label>Description:</label>
        <input
          type="text"
          name="description"
          value={roomType.description}
          onChange={handleChange}
        />

        <label>Rate:</label>
        <input
          type="number"
          name="rate"
          value={roomType.rate}
          onChange={handleChange}
        />

        <label>Active:</label>
        <input
          type="checkbox"
          name="active"
          checked={roomType.active}
          onChange={handleChange}
        />

        <button type="submit">{id ? "Update" : "Create"}</button>
      </form>
    </div>
  );
};

export default RoomTypesEditCreate;
