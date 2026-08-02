const MoreParticipantsTile = ({ count, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-3 p-3 lg:p-4 rounded-xl border border-border/50 bg-card/40 hover:bg-card/60 transition-colors duration-200 cursor-pointer w-full h-full min-h-0 min-w-0"
    >
      <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
        <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-muted-foreground">
          +{count}
        </span>
      </div>
      <p className="text-xs sm:text-sm text-muted-foreground">More participants</p>
    </button>
  );
};

export default MoreParticipantsTile;