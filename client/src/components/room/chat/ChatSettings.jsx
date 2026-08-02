import { useState } from "react";
import { ChevronLeft } from "lucide-react";

const ChatSettings = ({ onBack, currentUserId }) => {
  const [allowDirectMessages, setAllowDirectMessages] = useState(true);

  return (
    <>
      {/* Settings Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-4">
          {/* Direct Messages Section */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">
              Direct messages
            </h3>
            
            <div className="space-y-3">
              {/* Toggle for allowing DMs */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    Allow other participants to message me
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    When disabled, only admins can message you privately
                  </p>
                </div>
                <button
                  onClick={() => setAllowDirectMessages(!allowDirectMessages)}
                  className={`ml-3 relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    allowDirectMessages
                      ? "bg-primary"
                      : "bg-muted-foreground/30"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      allowDirectMessages ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              {/* Info box */}
              <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
                <p className="text-xs text-blue-900 dark:text-blue-100">
                  <strong>Note:</strong> This setting only affects direct messages between participants. 
                  You can always chat with the admin and in the group chat.
                </p>
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">
              Notifications
            </h3>
            
            <div className="space-y-2">
              <div className="flex items-center p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <input
                  type="checkbox"
                  id="notify-mentions"
                  defaultChecked
                  className="rounded"
                />
                <label htmlFor="notify-mentions" className="ml-3 text-sm text-foreground cursor-pointer">
                  Notify me of mentions
                </label>
              </div>

              <div className="flex items-center p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <input
                  type="checkbox"
                  id="notify-dms"
                  defaultChecked
                  className="rounded"
                />
                <label htmlFor="notify-dms" className="ml-3 text-sm text-foreground cursor-pointer">
                  Notify me of direct messages
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatSettings;