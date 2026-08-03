import { useState } from "react";
import { Send } from "lucide-react";

const MessageComposer = ({ placeholder, onSend, conversationLabel, conversationMode }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    console.log("Sending")
    if (message.trim()) {
      onSend(message, conversationMode);
      setMessage("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="px-4 py-3 bg-muted border-t border-border/50">
      <div className="flex gap-2 items-end">
        <input
          type="text"
          placeholder={placeholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 px-3 py-2 rounded-lg bg-card border border-border/50 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <button
          onClick={handleSend}
          disabled={!message.trim()}
          className="w-8 h-8 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default MessageComposer;