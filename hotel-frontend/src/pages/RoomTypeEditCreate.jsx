import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api/axios";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";
import { isValidName, isValidRate } from "../utils/validation";


const RoomTypesEditCreate = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const isEditing = Boolean(id);

   const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [rate, setRate] = useState("");
  const [active, setActive] = useState(true);

  const [errors, setErrors] = useState({});
   const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing) {
       setLoading(true);
      api
        .get(`/room-types/${id}`)
        .then((res) => {
          const data = res.data;
          setName(data.name);
          setDescription(data.description);
          setRate(data.rate);
          setActive(data.active);
        })
        .catch(() => setError("Oops something went wrong"))
        .finally(() => setLoading(false));
    }
  }, [id, isEditing]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!isValidName(name)) {
      newErrors.name = "Must be at least 3 characters";
    }

    if (!isValidRate(rate)) {
      newErrors.rate = "Must be number greater than zero";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);

         const payload = {
      name,
      description,
      rate: Number(rate),
      active,
    };

    const request = isEditing
      ? api.put(`/room-types/${id}`, payload)
      : api.post("/room-types", payload);

    request
      .then(() => navigate("/room-types"))
      .catch(() => setError("Oops something went wrong"))
      .finally(() => setLoading(false));
  };

  return (
    <div>
      {loading && <Spinner />}
      {error && <Modal message={error} reset={() => setError("")} />}

      <h2>{isEditing  ? "Edit Room Type" : "Create Room Type"}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <label>Name:</label>
        <input
          type="text"         
          value={name}
          onChange={(e) => setName(e.target.value)}        
        />
{errors.name && <p>{errors.name}</p>}

        <label>Description:</label>
        <input
          type="text"        
          value={description}
          onChange={(e) => setDescription(e.target.value)}          
        />

        <label>Rate:</label>
        <input
          type="number"         
          value={rate}
          onChange={(e) => setRate(e.target.value)}          
        />
{errors.rate && <p>{errors.rate}</p>}

        <label>Active:</label>
        <input
          type="checkbox"         
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
        />

        <button type="submit">{isEditing ? "Update" : "Create"}</button>
      </form>
    </div>
  );
};

export default RoomTypesEditCreate;
