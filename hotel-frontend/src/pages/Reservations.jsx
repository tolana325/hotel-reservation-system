import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";

const Reservations = () => {
 const [reservations, setReservations] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
 const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
     setLoading(true); 
   Promise.all([axios.get("/reservations"), axios.get("/room-types")])
      .then(([resReservations, resRoomTypes]) => {
        setReservations(resReservations.data);
        setRoomTypes(resRoomTypes.data);
      })
     .catch(() => {
        setError("Oops something went wrong");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []); 

   const handleDelete = (id) => {
    axios.delete(`/reservations/${id}`).then(() => {
      setReservations((prev) => prev.filter((res) => res.id !== id));
    });
  };

    const getTotalCost = (reservation) => {
    const type = roomTypes.find((t) => t.id === reservation.roomTypeId);
    if (!type) return "—";
    return reservation.numberOfNights * type.rate;
  };

  
  const getRoomTypeName = (reservation) => {
    const type = roomTypes.find((t) => t.id === reservation.roomTypeId);
    return type ? type.name : "—";
  };
   return (
    <div>
       {loading && <Spinner />}

      {error && <Modal message={error} reset={() => setError("")} />}

      <h2>Reservations</h2>
    <Link to="/reservations/create">
        <button>Create</button>
      </Link>
      
        {reservations.map((res) => (
          <div key={res.id}>
            <p>Email: {res.guestEmail}</p>
    <p>Room Type:{getRoomTypeName(res)}</p>
    <p>Check-In: {res.checkInDate}</p>
    <p>Nights: {res.numberOfNights}</p>
    <p>Total Cost: ${getTotalCost(res)}</p>
<Link to={`/reservations/edit/${res.id}`}>
      <button>Edit</button>
    </Link>
   <button onClick={() => handleDelete(res.id)}>Delete</button>

          </div>
        ))}
    
    </div>
  );
};

export default Reservations;
