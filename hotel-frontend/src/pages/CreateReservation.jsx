const CreateReservation = () => {
  return (
    <div>
      <h1>Create Reservation</h1>
      <form>
        <label>Guest Email:</label>
        <input type="email" />
        <label>Check-In Date:</label>
        <input type="date" />
        <label>Number of Nights:</label>
        <input type="number" />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default CreateReservation;
