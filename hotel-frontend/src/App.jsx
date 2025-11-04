import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/Navbar";
import Login from "./pages/Login";
import Reservations from "./pages/Reservations";
import RoomTypes from "./pages/RoomTypes";


const App = () => {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <NavBar
        loggedIn={loggedIn}
        login={() => setLoggedIn(true)}
        logout={() => setLoggedIn(false)}
      />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/room-types" element={<RoomTypes />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
