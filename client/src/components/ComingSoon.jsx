import { Clock } from "lucide-react";

const ComingSoon = ({ onClose, feature = "This feature" }) => {
  return (
    <div className="bg-background p-8 rounded-lg w-96 text-center">
      <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
      <h2 className="widget-title text-foreground text-lg mb-2">Coming Soon</h2>
      <p className="text-sm text-muted-foreground mb-6">
        {feature} is coming soon. Stay Tuned!
      </p>
      <button
        onClick={onClose}
        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition w-full"
      >
        Got it
      </button>
    </div>
  );
};

export default ComingSoon;
