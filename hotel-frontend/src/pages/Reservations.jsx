import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import Modal from "../components/Modal";
import Spinner from "../components/Spiner";

const Reservations = () => {
 const [reservations, setReservations] = useState([]);
 const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
     setLoading(true); 
    axios .get("/reservations")
    .then((response)=>{
      setReservations(response.data)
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
   return (
    <div>
       {loading && <Spinner />}

      {error && <Modal message={error} reset={() => setError("")} />}
        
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
