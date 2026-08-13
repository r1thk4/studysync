import ParticipantTile from "./ParticipantTile";
import MoreParticipantsTile from "./MoreParticipantsTile";

const ParticipantsGrid = ({
  participants = [],
  onShowParticipants,
  onParticipantsClick,
}) => {
  const participantCount = participants.length;

  const getLayoutConfig = () => {
    if (participantCount === 0) return { cols: 0, rows: 0, visible: 0 };
    if (participantCount === 1) return { cols: 1, rows: 1, visible: 1 };
    if (participantCount === 2) return { cols: 2, rows: 1, visible: 2 };
    if (participantCount === 3) return { cols: 3, rows: 1, visible: 3 };
    if (participantCount === 4) return { cols: 2, rows: 2, visible: 4 };
    if (participantCount === 5)
      return { cols: 3, rows: 2, visible: 5, centerLastRow: true };
    if (participantCount === 6) return { cols: 3, rows: 2, visible: 6 };
    if (participantCount === 7)
      return { cols: 4, rows: 2, visible: 7, centerLastRow: true };
    if (participantCount === 8) return { cols: 4, rows: 2, visible: 8 };
    if (participantCount === 9) return { cols: 3, rows: 3, visible: 9 };
    return { cols: 3, rows: 3, visible: 8, showMoreTile: true };
  };

  const config = getLayoutConfig();
  const visibleParticipants = participants.slice(0, config.visible);
  const hiddenCount = participantCount - config.visible;

  const firstRowCount =
    participantCount === 5 ? 3 : participantCount === 7 ? 4 : null;
  const firstRow = firstRowCount
    ? visibleParticipants.slice(0, firstRowCount)
    : [];
  const secondRow = firstRowCount
    ? visibleParticipants.slice(firstRowCount)
    : [];

  const gridColsClass =
    {
      1: "grid-cols-1",
      2: "grid-cols-2",
      3: "grid-cols-3",
      4: "grid-cols-4",
    }[config.cols] || "grid-cols-3";

  return (
    <div className="w-full h-full flex flex-col bg-background">
      {/* Desktop layout */}
      <div className="hidden lg:flex flex-1 p-4 gap-3 min-h-0 min-w-0">
        {config.centerLastRow ? (
          <div className="flex flex-col gap-3 w-full h-full min-h-0">
            {/* First row */}
            <div
              className={`grid flex-1 min-h-0 ${
                participantCount === 5 ? "grid-cols-3" : "grid-cols-4"
              } gap-3`}
            >
              {firstRow.map((participant) => (
                <ParticipantTile
                  key={participant.id}
                  participant={participant}
                  onClick={() =>
                    onParticipantsClick && onParticipantsClick(participant)
                  }
                />
              ))}
            </div>

            {/* Second row - centered */}
            <div className="flex-1 min-h-0 flex items-center justify-center">
              <div
                className={`grid gap-3 ${
                  participantCount === 5
                    ? "grid-cols-2 w-2/3"
                    : "grid-cols-3 w-3/4"
                }`}
              >
                {secondRow.map((participant) => (
                  <ParticipantTile
                    key={participant.id}
                    participant={participant}
                    onClick={() =>
                      onParticipantsClick && onParticipantsClick(participant)
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`grid ${gridColsClass} gap-3 w-full h-full auto-rows-fr`}
          >
            {visibleParticipants.map((participant) => (
              <ParticipantTile
                key={participant.id}
                participant={participant}
                onClick={() =>
                  onParticipantsClick && onParticipantsClick(participant)
                }
              />
            ))}

            {config.showMoreTile && hiddenCount > 0 && (
              <MoreParticipantsTile
                count={hiddenCount}
                onClick={onShowParticipants}
              />
            )}
          </div>
        )}
      </div>

      {/* Mobile layout */}
      <div className="lg:hidden grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 p-4 auto-rows-max">
        {participants.map((participant) => (
          <ParticipantTile
            key={participant.id}
            participant={participant}
            onClick={() =>
              onParticipantsClick && onParticipantsClick(participant)
            }
          />
        ))}
      </div>
    </div>
  );
};

export default ParticipantsGrid;
