import { X, ChevronLeft } from "lucide-react";

const RoomSidePanel = ({
  isOpen = false,
  onClose,
  title = "Panel",
  children,
  showBackButton = false,
  onBack = null,
  maxWidth = "w-96",
}) => {
  if (!isOpen) return null;

  return (
    <div className={`${maxWidth} h-full bg-card border-l border-border/50 flex flex-col overflow-hidden shadow-lg`}>
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/50 flex-shrink-0">
        <div className="flex items-center gap-3">
          {showBackButton && (
            <button
              onClick={onBack}
              className="w-8 h-8 rounded-lg border border-border/50 bg-transparent hover:bg-muted flex items-center justify-center transition-colors"
              aria-label="Go back"
            >
              <ChevronLeft className="w-4 h-4 text-foreground" />
            </button>
          )}
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg border border-border/50 bg-transparent hover:bg-muted flex items-center justify-center transition-colors"
          aria-label="Close panel"
        >
          <X className="w-4 h-4 text-foreground" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default RoomSidePanel;