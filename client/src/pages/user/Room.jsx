import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSocket } from "../../context/SocketContext";
import RoomTopBar from "../../components/room/RoomTopBar";
import ParticipantsGrid from "../../components/room/session_grid/ParticipantsGrid";
import RoomControls from "../../components/room/RoomControls";
import RoomSidePanel from "../../components/room/RoomSidePanel";
import ChatContainer from "../../components/room/chat/ChatContainer";
import GoalsPanel from "../../components/room/goals/GoalsPanel";
import RulesPanel from "../../components/room/rules/RulesPanel";
import ParticipantsPanel from "../../components/room/participants/ParticipantPanel";

const Room = () => {
  const { roomId } = useParams();

  console.log("Room ID:", roomId);

  const socket = useSocket();
  const [room, setRoom] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openPanel, setOpenPanel] = useState(null);
  const [selectedParticipant, setSelectedParticipant] = useState(null);
  const currentUserId = localStorage.getItem("userId");
  const backendUrl =
    import.meta.env.REACT_APP_BACKEND_URL || "http://localhost:5002";

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${backendUrl}/api/rooms/${roomId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        setRoom(data.room);
        setParticipants(data.members || []);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching room:", error);
        setLoading(false);
      }
    };

    fetchRoom();
  }, [roomId]);

  useEffect(() => {
    if (socket && room && currentUserId) {
      socket.emit("join-room", {
        roomId,
        userId: currentUserId,
      });

      socket.on("user-joined", (data) => {
        setParticipants(data.participants || []);
      });

      socket.on("user-left", (data) => {
        setParticipants(data.participants || []);
      });

      return () => {
        socket.off("user-joined");
        socket.off("user-left");
      };
    }
  }, [socket, room, roomId, currentUserId]);

  const handleParticipantClick = (participant) => {
    setSelectedParticipant(participant);
    setOpenPanel("participants");
  };

  if (loading) return <div> Loading room...</div>;
  if (!room) return <div>Room not found</div>;

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <RoomTopBar room_name={room.name} room_topic={room.topic} />

      <div className="flex-1 min-h-0 flex">
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <ParticipantsGrid
            participants={participants}
            onParticipantClick={handleParticipantClick}
          />
        </div>

        {/* Side Panel - Conditional rendering */}
        {openPanel === "chat" && (
          <ChatContainer
            isOpen={true}
            onClose={() => setOpenPanel(null)}
            participants={participants}
            currentUserId={currentUserId}
            roomId={roomId}
            socket={socket}
          />
        )}

        {openPanel === "participants" && (
          <RoomSidePanel
            title="Participants"
            onClose={() => {
              setOpenPanel(null);
              setSelectedParticipant(null);
            }}
          >
            {selectedParticipant ? (
              <div className="p-4">
                <button
                  onClick={() => setSelectedParticipant(null)}
                  className="mb-4 text-sm text-blue-500 hover:underline"
                >
                  ← Back to all
                </button>
                <div className="flex flex-col items-center gap-4">
                  <div
                    className={`w-20 h-20 rounded-full flex items-center justify-center font-semibold text-lg text-white ${
                      selectedParticipant.status === "speaking"
                        ? "bg-green-500"
                        : selectedParticipant.status === "away"
                          ? "bg-red-500"
                          : "bg-primary"
                    }`}
                  >
                    {selectedParticipant.initials}
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-foreground">
                      {selectedParticipant.name}
                    </h3>
                    <p className="text-sm text-muted-foreground capitalize">
                      {selectedParticipant.status}
                    </p>
                    <p className="text-sm text-muted-foreground capitalize mt-2">
                      {selectedParticipant.role}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <ParticipantsPanel
                participants={participants}
                onParticipantSelect={setSelectedParticipant}
              />
            )}
          </RoomSidePanel>
        )}

        {openPanel === "goals" && (
          <RoomSidePanel title="Goals" onClose={() => setOpenPanel(null)}>
            <GoalsPanel />
          </RoomSidePanel>
        )}

        {openPanel === "rules" && (
          <RoomSidePanel title="Rules" onClose={() => setOpenPanel(null)}>
            <RulesPanel />
          </RoomSidePanel>
        )}
      </div>

      <RoomControls
        onChatToggle={() => setOpenPanel(openPanel === "chat" ? null : "chat")}
        onTimerToggle={() => console.log("Timer")}
        onRulesToggle={() =>
          setOpenPanel(openPanel === "rules" ? null : "rules")
        }
        onGoalsToggle={() =>
          setOpenPanel(openPanel === "goals" ? null : "goals")
        }
        onParticipantsToggle={() => {
          console.log("Participants clicked");
          setOpenPanel(openPanel === "participants" ? null : "participants");
        }}
        onMicToggle={() => console.log("Mic")}
        onVideoToggle={() => console.log("Video")}
        onLeaveSession={() => {
          socket.emit("leave-room", {
            roomId,
            userId: currentUserId,
            userName: localStorage.getItem("username"),
          });
          window.location.href = "/dashboard";
        }}
      />
    </div>
  );
};

export default Room;
