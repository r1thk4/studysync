const GoalsPanel = ({ groupGoals = [], personalGoals = [], onAddGoal }) => {
  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Group Goals */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Group goals</h3>
        {groupGoals.length === 0 ? (
          <p className="text-xs text-muted-foreground">No group goals set yet</p>
        ) : (
          <div className="space-y-2">
            {groupGoals.map((goal, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-muted">
                <p className="text-sm text-foreground">{goal.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{goal.description}</p>
                {goal.progress !== undefined && (
                  <div className="mt-2 w-full bg-border rounded-full h-1.5">
                    <div
                      className="bg-primary h-1.5 rounded-full"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Personal Goals */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">My goals</h3>
        {personalGoals.length === 0 ? (
          <p className="text-xs text-muted-foreground">No personal goals set yet</p>
        ) : (
          <div className="space-y-2">
            {personalGoals.map((goal, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-foreground">{goal.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{goal.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Goal Button */}
      <button
        onClick={onAddGoal}
        className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
      >
        Add goal
      </button>
    </div>
  );
};

export default GoalsPanel;