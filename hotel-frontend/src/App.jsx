import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Reservations from "./pages/Reservations";
import RoomTypes from "./pages/RoomTypes";
import CreateReservation from "./pages/CreateReservation";
import EditReservation from "./pages/EditReservation";
import CreateRoomType from "./pages/CreateRoomType";
import EditRoomType from "./pages/EditRoomType";

const App=()=> {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/reservations/create" element={<CreateReservation />} />
        <Route path="/reservations/edit/:id" element={<EditReservation />} />
        <Route path="/room-types" element={<RoomTypes />} />
        <Route path="/room-types/create" element={<CreateRoomType />} />
        <Route path="/room-types/edit/:id" element={<EditRoomType />} />
      </Routes>
    </Router>
  );
}

export default App;
