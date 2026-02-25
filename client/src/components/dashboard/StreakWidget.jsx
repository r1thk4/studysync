import { Flame } from "lucide-react";

const StreakWidget = () => {
    const currentStreak = 12;
    const days = ["S", "M", "T", "W", "T", "F", "S"];
    const completedDays =[true, true, false, true, false, false, false];
    const currDay = new Date().getDay();
    
    return (
        <div className="card-glass p-4 sm:p-4 lg:p-6 h-full flex flex-col animate-fade-in" style= {{ animationDelay: "0.3s"}}>
            <div className="flex items-center justify-between mb-2">
                <h1 className="widget-title text-foreground text-base sm:text-base lg:text-lg"> Daily Streak </h1>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center ">
                <Flame className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 animate-flame streak-flame" />
                <span className="font-heading textbase sm:text-lg lg:text-xl" >{currentStreak}</span>
                <span className="font-heading text-[10px] sm:text-xs text-muted-foreground mt-1" >Day Streak!</span>
            </div>
            <div className="flex justify-between pt-3 border-t border-border">
                {days.map( (day, index) => {
                    return (
                        <div key={index} className="flex flex-col items-center gap-1" >
                            <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[9px] sm:text-xs font-medium transition-all ${completedDays[index] ? "bg-primary text-primary-foreground" : index === currDay ? "bg-accent/50 text-accent-foreground border border-accent" : "bg-muted text-muted-foreground"}` }
                            >{completedDays[index] ? "✓" : day}
                            </div>
                        </div>
                    );} 
                )}
            </div>
        </div>
    )
}

export default StreakWidget;