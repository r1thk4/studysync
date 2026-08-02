import { Routes, Route } from "react-router-dom";
import "./App.css";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/user/Dashboard";
import Rooms from "./pages/user/Rooms";
import History from "./pages/user/History";
import Profile from "./pages/user/Profile";
import Friends from "./pages/user/Friends";
import CreateRoom from "./components/room/CreateRoom";
import Room from "./pages/user/Room";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/history" element={<History />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/friends" element={<Friends />} />

      <Route path="/create-room" element={<CreateRoom />} />

      <Route path="/room-test" element={<Room />} />
      <Route path="/room/:roomId" element={<Room />} />
    </Routes>
  );
}

export default App;