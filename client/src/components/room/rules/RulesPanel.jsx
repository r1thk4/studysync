const RulesPanel = ({ rules = [], isAdmin = false, onEditRules }) => {
  return (
    <div className="flex flex-col gap-4 p-4 h-full">
      {rules.length === 0 ? (
        <div className="flex items-center justify-center h-full text-center">
          <div>
            <p className="text-sm text-muted-foreground">No rules set yet</p>
            {isAdmin && (
              <button
                onClick={onEditRules}
                className="mt-4 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
              >
                Add rules
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="space-y-3 flex-1 overflow-y-auto">
            {rules.map((rule, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-muted border-l-4 border-primary">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{rule.title}</p>
                    {rule.description && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {rule.description}
                      </p>
                    )}
                  </div>
                  <span className="text-lg">{rule.icon || "📋"}</span>
                </div>
              </div>
            ))}
          </div>

          {isAdmin && (
            <button
              onClick={onEditRules}
              className="w-full px-4 py-2 rounded-lg bg-muted text-foreground font-medium text-sm hover:bg-muted/80 transition-colors border border-border/50"
            >
              Edit rules
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default RulesPanel;