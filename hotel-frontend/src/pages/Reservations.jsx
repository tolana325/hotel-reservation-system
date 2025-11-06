import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";

const Reservations = () => {
 const [reservations, setReservations] = useState([]);


  useEffect(()=>{
    axios .get("/reservations")
    .then((response)=>{
      setReservations(response.data)
    })
  }, []);

   const handleDelete = (id) => {
    axios.delete(`/reservations/${id}`).then(() => {
      setReservations((prev) => prev.filter((res) => res.id !== id));
    });
  };
   return (
    <div>
      <h2>Reservations</h2>
  <button>
     <Link to="/reservations/create">Create</Link>
      </button>
      
        {reservations.map((res) => (
          <div key={res.id}>
            <p>Email: {res.guestEmail}</p>
    <p>Room Type: {res.roomType}</p>
    <p>Check-In: {res.checkInDate}</p>
    <p>Nights: {res.numberOfNights}</p>
    <p>Total Cost: {res.totalCost}</p>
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
