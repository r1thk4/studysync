

/* import { useState } from "react";
import { joinRoom } from "../../api";

const JoinLink = ({ onClose }) => { 
  const [joinLink, setJoinLink] = useState("");

  const handleJoin = async () => {
    const link = localStorage.getItem("link"); 

    try {
      const res = await joinRoom(link, joinLink);
      console.log(res);
      onClose();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-background p-6 rounded-lg w-96">
      <h2 className="widget-title text-foreground text-base mb-3">
        Join Room by Link
      </h2>
      <input
        type="text"
        placeholder="Enter Join Link"
        value={joinLink} 
        onChange={(e) => setJoinLink(e.target.value)}
        className="px-3 py-2 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-primary/50 w-full mb-4"
      />

      <div className="flex justify-end gap-2">
        <button onClick={onClose}>Cancel</button>
        <button onClick={handleJoin}>Join</button>
      </div>
    </div>
  );
};

export default JoinLink; */