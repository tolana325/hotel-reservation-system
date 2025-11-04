import { useState, useEffect } from "react";

const CreateReservation = () => {
  const [numberNights, setNumberNights] = useState(0);
  const [roomRate, setRoomRate] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [selectedType, setSelectedType] = useState("");
  const [roomTypes, setRoomTypes] = useState([
    { id: 1, name: "King" },
    { id: 2, name: "Queen" },
    { id: 3, name: "Suite" }, //change this letter to use from db"
  ]);

  const handleNumberNightsChange = (e) => {
    setNumberNights(Number(e.target.value));
  };

  const handleRoomRateChange = (e) => {
    setRoomRate(Number(e.target.value));
  };

  const handleTypeChange = (e) => {
    setSelectedType(e.target.value);
  };

  useEffect(() => {
    setTotalCost(numberNights * roomRate);
  }, [numberNights, roomRate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reservation created!");
  };

  return (
    <div>
      <h1>Create Reservation</h1>
      <form onSubmit={handleSubmit}>
        <label>Guest Email:</label>
        <input type="email" required />

        <label>Room Type:</label>
        <select id="roomType" value={selectedType} onChange={handleTypeChange}>
          <option value="">-- Select Room Type --</option>
          {roomTypes.map((type) => (
            <option key={type.id} value={type.name}>
              {type.name}
            </option>
          ))}
        </select>

        <label>Room Rate:</label>
        <input
          type="number"
          value={roomRate}
          onChange={handleRoomRateChange}
          placeholder="Enter rate per night"
        />

        <label>Check-In Date:</label>
        <input type="date" />

        <label>Number of Nights:</label>
        <input
          type="number"
          value={numberNights}
          onChange={handleNumberNightsChange}
        />

        <h3>Total Cost: ${totalCost.toFixed(2)}</h3>

        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default CreateReservation;

