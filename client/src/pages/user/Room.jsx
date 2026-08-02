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
  const currentUserId = localStorage.getItem("userId");
  const backendUrl =
    import.meta.env.REACT_APP_BACKEND_URL || "http://localhost:5002";

  const normalizeMember = (member) => {
    const user = member.userId;

    const name =
      [user?.Fname, user?.Lname].filter(Boolean).join(" ") ||
      user?.username ||
      "Unknown User";

    return {
      id: user?._id,
      name,
      initials: name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase()
        .slice(0, 2),
      status: "active",
      role: member.role,
    };
  };

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${backendUrl}/api/rooms/${roomId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        setRoom(data.room);
        setParticipants((data.members || []).map(normalizeMember));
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
        userName: localStorage.getItem("username"),
      });

      socket.on("user-joined", (data) => {
        setParticipants(data.participants);
      });

      socket.on("user-left", (data) => {
        setParticipants(data.participants);
      });

      return () => {
        socket.off("user-joined");
        socket.off("user-left");
      };
    }
  }, [socket, room, roomId, currentUserId]);

  if (loading) return <div> Loading room...</div>;
  if (!room) return <div>Room not found</div>;

  /* const mockRoom = {
    id: "123",
    name: "DSA Grind",
    topic: "Dynamic Programming",
    type: "public",
  };

  const participants = [
    { id: 1, name: "Alex Johnson", initials: "AJ", status: "speaking" },
    { id: 2, name: "Sam Rivera", initials: "SR", status: "muted" },
    { id: 3, name: "Maya Patel", initials: "MP", status: "away" },
    { id: 4, name: "Jordan T.", initials: "JT", status: "muted" },
    { id: 5, name: "Casey W.", initials: "CW", status: "speaking" },
  ];

  const groupGoals = [
    {
      title: "Complete 5 DP problems",
      description: "As a group",
      progress: 60,
    },
  ];

  const personalGoals = [
    {
      title: "Understand LCS",
      description: "My personal goal",
    },
  ];

  const rules = [
    {
      title: "No phones during session",
      description: "Keep focused on the study material",
      icon: "📱",
    },
    {
      title: "Speak when needed",
      description: "Mute when not speaking",
      icon: "🎤",
    },
    {
      title: "Questions welcome",
      description: "Ask in chat or voice anytime",
      icon: "❓",
    },
  ]; */

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <RoomTopBar room_name={room.name} room_topic={room.topic} />

      <div className="flex-1 min-h-0 flex">
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <ParticipantsGrid participants={participants} />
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
      </div>

      {/* {openPanel === "goals" && (
          <RoomSidePanel
            isOpen={true}
            onClose={() => setOpenPanel(null)}
            title="Goals"
          >
            <GoalsPanel
              groupGoals={groupGoals}
              personalGoals={personalGoals}
              onAddGoal={() => console.log("Add goal")}
            />
          </RoomSidePanel>
        )}

        {openPanel === "rules" && (
          <RoomSidePanel
            isOpen={true}
            onClose={() => setOpenPanel(null)}
            title="Session Rules"
          >
            <RulesPanel
              rules={rules}
              isAdmin={false}
              onEditRules={() => console.log("Edit rules")}
            />
          </RoomSidePanel>
        )}

        {openPanel === "participants" && (
          <RoomSidePanel
            isOpen={true}
            onClose={() => setOpenPanel(null)}
            title="Participants"
          >
            <ParticipantsPanel participants={participants} />
          </RoomSidePanel>
        )}
      </div>
 */}
      {/* Bottom Controls */}
      <RoomControls
        onChatToggle={() => setOpenPanel(openPanel === "chat" ? null : "chat")}
        onTimerToggle={() => console.log("Timer")}
        onRulesToggle={() =>
          setOpenPanel(openPanel === "rules" ? null : "rules")
        }
        onGoalsToggle={() =>
          setOpenPanel(openPanel === "goals" ? null : "goals")
        }
        onParticipantsToggle={() =>
          setOpenPanel(openPanel === "participants" ? null : "participants")
        }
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
