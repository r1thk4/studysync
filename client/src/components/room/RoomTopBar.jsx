import { PhoneOff, ChevronDown } from "lucide-react";
import { useState } from "react";

const RoomTopBar = ({
  room_name,
  room_topic,
  timer_display = "00:00",
  onEndSession,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div className="w-full border-b border-border/50 p-4">
      <div className="md:hidden flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h2 className="widget-title text-foreground text-base mb-1">
            {room_name}
          </h2>
        </div>
        <div className="flex items-center gap-3 whitespace-nowrap">
          <span className="text-xs text-muted-foreground">Timer</span>
          <span className="text-base font-semibold text-foreground font-mono">
            {timer_display}
          </span>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 hover:bg-muted rounded-lg transition-all duration-200"
            aria-label={isExpanded ? "Collapse" : "Expand"}
            title={isExpanded ? "Collapse" : "Expand"}
          >
            <ChevronDown
              className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border/50 space-y-4">
          <div>
            <p className="text-xs text-muted-foreground font-display truncate">
              {room_topic}
            </p>
          </div>
          <button
            onClick={onEndSession}
            className="btn-primary bg-destructive hover:bg-destructive/90 text-destructive-foreground flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 rounded-xl transition-all duration-200"
            aria-label="End session"
          >
            <PhoneOff className="w-4 h-4 flex-shrink-0" />
            <span className="hidden sm:inline">End session</span>
            <span className="sm:hidden">End</span>
          </button>
        </div>
      )}
      <div className="hidden md:flex flex-row justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <h2 className="widget-title text-foreground text-base mb-1">
            {room_name}
          </h2>
          <p className="text-xs text-muted-foreground font-display truncate">
            {room_topic}
          </p>
        </div>
        <div className="flex flex-row gap-4 items-center whitespace-nowrap">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Timer</span>
            <span className="text-base font-semibold text-foreground font-mono">
              {timer_display}
            </span>
          </div>

          {/* End Session button */}
          <button
            onClick={onEndSession}
            className="btn-primary bg-destructive hover:bg-destructive/90 text-destructive-foreground flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-200"
            aria-label="End session"
            title="End session"
          >
            <PhoneOff className="w-4 h-4 flex-shrink-0" />
            <span>End session</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoomTopBar;
