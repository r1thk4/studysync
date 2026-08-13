const ParticipantTile = ({ participant, onClick }) => {
  return (
    <div onClick={onClick}
    className="flex flex-col items-center justify-center gap-3 p-3 lg:p-4 rounded-xl border border-border/50 bg-card/40 w-full h-full min-h-0 min-w-0 cursor-pointer hover:bg-card/60 transition-colors">
      <div className="relative flex-shrink-0">
        {participant.status === "speaking" && (
          <div className="absolute -inset-1 rounded-full ring-2 ring-primary/80 animate-pulse" />
        )}
        <div
          className={`w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full
                      flex items-center justify-center
                      font-semibold text-base sm:text-lg lg:text-xl
                      transition-all duration-200 ${
                        participant.status === "speaking"
                          ? "bg-primary text-white"
                          : participant.status === "muted"
                            ? "bg-secondary text-foreground"
                            : participant.status === "away"
                              ? "bg-accent text-foreground"
                              : "bg-midnight text-white"
                      }`}
        >
          {participant.initials}
        </div>
        <div
          className={`absolute bottom-0 right-0 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-2 border-white ${
            participant.status === "speaking"
              ? "bg-green-500"
              : participant.status === "muted"
                ? "bg-muted-foreground"
                : participant.status === "away"
                  ? "bg-red-500"
                  : "bg-muted-foreground"
          }`}
        />
      </div>
      <div className="text-center min-w-0">
        <p className="text-xs sm:text-sm font-semibold text-foreground leading-tight truncate">
          {participant.name}
        </p>
      </div>
    </div>
  );
};

export default ParticipantTile;