import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  MessageCircle,
  Clock,
  BookOpen,
  Target,
  Users,
  PhoneOff,
  Moon,
  Sun,
} from "lucide-react";
import { useState } from "react";

const RoomControls = ({
  isMicMuted = false,
  isVideoEnabled = false,
  onMicToggle,
  onVideoToggle,
  onChatToggle,
  onTimerToggle,
  onRulesToggle,
  onGoalsToggle,
  onParticipantsToggle,
  onLeaveSession,
  timerData = {
    timeRemaining: "18:42",
    phase: "Focus",
    completedRounds: 2,
    totalRounds: 4,
    totalStudyTime: "1h 07m",
  },
}) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.documentElement.classList.contains("dark");
  });

  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  return (
    <div className="w-full border-t border-border/50 bg-card/40 backdrop-blur-sm px-6 py-2 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          onClick={onMicToggle}
          className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 ${
            isMicMuted
              ? "bg-destructive/20 hover:bg-destructive/30 text-destructive"
              : "bg-muted hover:bg-muted/80 text-foreground"
          }`}
          aria-label={isMicMuted ? "Unmute microphone" : "Mute microphone"}
          title={isMicMuted ? "Unmute" : "Mute"}
        >
          {isMicMuted ? (
            <MicOff className="w-5 h-5" />
          ) : (
            <Mic className="w-5 h-5" />
          )}
        </button>

        {isVideoEnabled && (
          <button
            onClick={onVideoToggle}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 bg-muted hover:bg-muted/80 text-foreground"
            aria-label="Turn off camera"
            title="Camera off"
          >
            <Video className="w-5 h-5" />
          </button>
        )}

        <button
          onClick={onLeaveSession}
          className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
          aria-label="Leave session"
          title="Leave"
        >
          <PhoneOff className="w-5 h-5" />
        </button>
      </div>

      {/* Center Section: Timer Display */}
      <div className="flex flex-row gap-6 items-center justify-center px-4 py-4 min-w-max">
        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
          {timerData.phase} :
        </p>
        <p className="text-2xl font-bold text-foreground font-mono leading-tight">
          {timerData.timeRemaining} |
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          Round {timerData.completedRounds + 1} of {timerData.totalRounds}
        </p>
      </div>

      {/* Right Section: Feature Toggles */}
      <div className="flex items-center gap-2">
        {/* Chat */}
        <button
          onClick={onChatToggle}
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 bg-transparent hover:bg-muted border border-border/50 hover:border-border text-foreground"
          aria-label="Toggle chat"
          title="Chat"
        >
          <MessageCircle className="w-5 h-5" />
        </button>

        {/* Timer Settings */}
        <button
          onClick={onTimerToggle}
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 bg-transparent hover:bg-muted border border-border/50 hover:border-border text-foreground"
          aria-label="Toggle timer"
          title="Timer"
        >
          <Clock className="w-5 h-5" />
        </button>

        {/* Rules */}
        <button
          onClick={onRulesToggle}
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 bg-transparent hover:bg-muted border border-border/50 hover:border-border text-foreground"
          aria-label="Show session rules"
          title="Rules"
        >
          <BookOpen className="w-5 h-5" />
        </button>

        {/* Goals */}
        <button
          onClick={onGoalsToggle}
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 bg-transparent hover:bg-muted border border-border/50 hover:border-border text-foreground"
          aria-label="Show goals"
          title="Goals"
        >
          <Target className="w-5 h-5" />
        </button>

        {/* Participants */}
        <button
          onClick={onParticipantsToggle}
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 bg-transparent hover:bg-muted border border-border/50 hover:border-border text-foreground"
          aria-label="Show participants"
          title="Participants"
        >
          <Users className="w-5 h-5" />
        </button>

        <div className="w-0.5 h-6 bg-border/50" />

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 bg-transparent hover:bg-muted border border-border/50 hover:border-border text-foreground"
          aria-label={
            isDarkMode ? "Switch to light mode" : "Switch to dark mode"
          }
          title={isDarkMode ? "Light mode" : "Dark mode"}
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
};

export default RoomControls;
