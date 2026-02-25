import { useState } from "react";
import { Play, Pause, Users, Clock } from "lucide-react";

const ActiveSessions = () => {
    const [isPlaying, setIsPlaying] = useState(true);

    return (
        <div className="card-glass p-4 h-full animate-fade-in flex flex-col overflow-hidden" style={ { animationDelay: "0.3s" }}>
            <div className="flex items-center justify-between mb-3">
                <h1 className="widget-title text-foreground text-base"> Active Sessions </h1>
                <div className="flex items-center gap-1.5 text-xs text-primary">
                    <span className="rounded-full bg-primary animate-pulse w-2 h-2" />
                    LIVE
                </div>
            </div>
        <div className="bg-muted/50 rounded-xl p-3 mb-3">
            <h4 className="font-display text-base text-foreground mb-0.5">Finals Prep Group</h4>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" /> 
                    5 members
                </span>
                <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Started 45min ago
                </span>
            </div>
        </div>
        <div className="flex-1 flex items-center justify-center gap-6 ">
            <div className="text-center">
                <div className="font-display text-4xl text-foreground tracking-wider">
                    01:23:45
                </div>
                <p className="text-xs text-muted-foreground mt-1"> Session Duration </p>
            </div>
            <button onClick={ () => setIsPlaying(!isPlaying)} className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground transition-all hover:scale-105 animate-pulse-glow flex-shrink-0">
                {isPlaying ? (
                    <Pause className="w-5 h-5" />
                ) : (
                    <Play className="w-5 h-5 ml-0.5" />
                )}
            </button>
        </div>
        </div>
    )
}

export default ActiveSessions;