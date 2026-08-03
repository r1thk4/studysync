import { useState } from "react";
import RoomSidePanel from "../RoomSidePanel"
import ChatPanel from "../chat/ChatPanel"
import ParticipantsPanel from "../participants/ParticipantPanel"
import ChatSettings from "../chat/ChatSettings"

const ChatContainer = ({
  isOpen = false,
  onClose,
  participants = [],
  currentUserId,
  roomId,
  socket,
}) => {
  const [activeView, setActiveView] = useState("chat");

  const views = {
    chat: {
      title: "Chat",
      component: (
        <ChatPanel
          participants={participants}
          currentUserId={currentUserId}
          roomId={roomId}
          socket={socket}
          onParticipantsClick={() => setActiveView("participants")}
          onSettingsClick={() => setActiveView("settings")}
          onClosePanel={onClose}
        />
      ),
      showBackButton: false,
    },
    participants: {
      title: "Participants",
      component: (
        <ParticipantsPanel
          participants={participants}
          onBack={() => setActiveView("chat")}
        />
      ),
      showBackButton: true,
      onBack: () => setActiveView("chat"),
    },
    settings: {
      title: "Chat Settings",
      component: (
        <ChatSettings
          onBack={() => setActiveView("chat")}
          currentUserId={currentUserId}
        />
      ),
      showBackButton: true,
      onBack: () => setActiveView("chat"),
    },
  };

  const currentView = views[activeView];

  return (
    <RoomSidePanel
      isOpen={isOpen}
      onClose={onClose}
      title={currentView.title}
      showBackButton={currentView.showBackButton}
      onBack={currentView.onBack}
    >
      {currentView.component}
    </RoomSidePanel>
  );
};

export default ChatContainer;