const ParticipantsPanel = ({ participants = [], onParticipantSelect }) => {
  return (
    <div className="flex flex-col gap-2 p-4">
      {participants.length === 0 ? (
        <p className="text-sm text-muted-foreground">No participants yet</p>
      ) : (
        <div className="space-y-2">
          {participants.map((participant) => (
            <div
              key={participant.id}
              onClick={() => onParticipantSelect && onParticipantSelect(participant)}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm text-white ${
                participant.status === "speaking"
                  ? "bg-green-500"
                  : participant.status === "away"
                  ? "bg-red-500"
                  : "bg-primary"
              }`}>
                {participant.initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {participant.name}
                </p>
                <p className="text-xs text-muted-foreground capitalize">
                  {participant.status}
                </p>
              </div>
              {participant.status === "speaking" && (
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ParticipantsPanel;