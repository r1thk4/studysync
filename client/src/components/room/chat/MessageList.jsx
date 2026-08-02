const MessageList = ({
  messages = [],
  currentUserId,
  conversationMode,
  directMessageRecipient,
}) => {
  const filteredMessages = messages.filter((msg) => {
    if (conversationMode === "direct" && msg.mode === "direct") {
      return (
        (msg.sender.id === currentUserId &&
          msg.recipient === directMessageRecipient) ||
        (msg.sender.id === directMessageRecipient &&
          msg.recipient === currentUserId)
      );
    }

    if (conversationMode === "direct" && msg.mode !== "direct") {
      return false;
    }

    if (conversationMode !== "direct" && msg.mode === conversationMode) {
      return true;
    }

    return false;
  });

  return (
    <div className="flex-1 flex flex-col">
      {filteredMessages.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-center">
          <div>
            <p className="text-sm text-muted-foreground">
              No messages yet
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Start the conversation
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender.id === currentUserId
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div className="max-w-xs">
                {msg.sender.id !== currentUserId && (
                  <p className="text-xs text-muted-foreground font-semibold mb-1">
                    {msg.sender.name}
                  </p>
                )}

                <div
                  className={`rounded-lg px-3 py-2 ${
                    msg.sender.id === currentUserId
                      ? "bg-primary text-primary-foreground rounded-tr-none"
                      : "bg-muted text-foreground rounded-tl-none"
                  }`}
                >
                  <p className="text-sm break-words">{msg.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessageList;