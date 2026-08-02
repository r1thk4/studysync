import { useState, useRef, useEffect } from "react";
import { Users, Settings, ChevronDown, ChevronUp } from "lucide-react";
import MessageList from "./MessageList";
import MessageComposer from "./MessageComposer";

const ChatPanel = ({
  participants = [],
  currentUserId = "user-1",
  roomId,
  socket,
  onParticipantsClick,
  onSettingsClick,
  onClosePanel,
}) => {
  const [conversationMode, setConversationMode] = useState("everyone");
  const [directMessageRecipient, setDirectMessageRecipient] = useState(null);
  const [isDMListOpen, setIsDMListOpen] = useState(true);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if(!socket) return;

    socket.on('new-message', (data) => {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: { id: data.userId, name: data.userName },
        content: data.content,
        mode: data.mode,
        timestamp: new Date(data.timestamp)
      }]);
    });

    return () => socket.off('new-message');
  }, [socket]);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (content) => {
    if (!socket) return;

    socket.emit('send-message', {
      roomId,
      userId: currentUserId,
      userName: localStorage.getItem('username'),
      content,
      mode: conversationMode
    });
  };

  const getPlaceholder = () => {
    if (conversationMode === "everyone") return "Message everyone...";
    if (conversationMode === "admin") return "Message admin...";
    if (directMessageRecipient) {
      const recipient = participants.find((p) => p.userId._id === directMessageRecipient);
      return `Message ${recipient?.userId.name || "participant"}...`;
    }
    return "Type a message...";
  };

  const getCurrentConversationLabel = () => {
    if (conversationMode === "everyone") return "Everyone";
    if (conversationMode === "admin") return "Admin";
    if (directMessageRecipient) {
      const recipient = participants.find(
        (p) => p.id === directMessageRecipient,
      );
      return recipient?.name || "Direct message";
    }
    return "Select a conversation";
  };

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-end p-2 border-b border-border/50 flex-shrink-0">
        <div className="flex gap-1">
          <button
            onClick={onParticipantsClick}
            className="w-6 h-6 rounded-lg border border-border/50 bg-transparent hover:bg-muted flex items-center justify-center transition-colors"
            aria-label="View participants"
            title="Participants"
          >
            <Users className="w-3 h-3 text-foreground" />
          </button>
          <button
            onClick={onSettingsClick}
            className="w-6 h-6 rounded-lg border border-border/50 bg-transparent hover:bg-muted flex items-center justify-center transition-colors"
            aria-label="Settings"
            title="Settings"
          >
            <Settings className="w-3 h-3 text-foreground" />
          </button>
        </div>
      </div>

      {/* Conversation Mode Tabs */}
      <div className="flex gap-2 px-4 py-2 bg-muted border-b border-border/50 flex-shrink-0">
        <button
          onClick={() => {
            setConversationMode("everyone");
            setDirectMessageRecipient(null);
          }}
          className={`flex-1 px-3 py-1.5 rounded-lg font-medium text-xs sm:text-sm transition-colors ${
            conversationMode === "everyone"
              ? "bg-primary text-primary-foreground"
              : "bg-transparent text-muted-foreground hover:text-foreground border border-border/50"
          }`}
        >
          Everyone
        </button>
        <button
          onClick={() => {
            setConversationMode("admin");
            setDirectMessageRecipient(null);
          }}
          className={`flex-1 px-3 py-1.5 rounded-lg font-medium text-xs sm:text-sm transition-colors ${
            conversationMode === "admin"
              ? "bg-primary text-primary-foreground"
              : "bg-transparent text-muted-foreground hover:text-foreground border border-border/50"
          }`}
        >
          Admin
        </button>
      </div>

      {/* Direct Messages List */}
      {conversationMode === "everyone" && (
        <div className="border-b border-border/50 flex-shrink-0">
          <button
            onClick={() => setIsDMListOpen(!isDMListOpen)}
            className="w-full flex items-center justify-between px-4 py-2 hover:bg-muted/50 transition-colors"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Direct messages
            </p>
            {isDMListOpen ? (
              <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </button>

          {isDMListOpen && (
            <div className="max-h-40 overflow-y-auto px-2 py-1 border-t border-border/50">
              <div className="flex flex-col gap-0.5">
                {participants.map((participant) => (
                  <button
                    key={participant.id}
                    onClick={() => {
                      setConversationMode("direct");
                      setDirectMessageRecipient(participant.id);
                    }}
                    className="text-left px-2 py-1.5 rounded-lg text-xs sm:text-sm text-foreground hover:bg-muted transition-colors truncate"
                  >
                    {participant.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3 min-h-0">
        <MessageList
          messages={messages}
          currentUserId={currentUserId}
          conversationMode={conversationMode}
          directMessageRecipient={directMessageRecipient}
        />
      </div>

      {/* Message Composer */}
      <div className="sticky bottom-0 flex-shrink-0">
        <MessageComposer
          placeholder={getPlaceholder()}
          onSend={handleSendMessage}
          conversationLabel={conversationMode.charAt(0).toUpperCase() + conversationMode.slice(1)}
        />
      </div>
    </>
  );
};

export default ChatPanel;