import { useState } from "react";
import { joinRoom } from "../../api";

const JoinRoom = ({ onClose }) => { 
  const [joinCode, setJoinCode] = useState("");

  const handleJoin = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await joinRoom(token, joinCode);
      console.log(res);
      onClose();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-background p-6 rounded-lg w-96">
        <h2 className="widget-title text-foreground text-base mb-3">
          Join Room
        </h2>
        <input
          type="text"
          placeholder="Enter Join Code"
          value={joinCode}
          onChange={(e) => setJoinCode(e.target.value)}
          className="px-3 py-2 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-primary/50 w-full mb-4"
        />

        <div className="flex justify-end gap-5">
          <button onClick={onClose}> Cancel </button>
          <button onClick={handleJoin}> Join </button>
        </div>
      </div>
    </div>
  );
};

export default JoinRoom;