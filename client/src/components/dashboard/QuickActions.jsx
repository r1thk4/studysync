import { Plus, Hash, Link } from "lucide-react";

const ActionCard = ({icon : Icon, title, variant}) => {
    const variants = {
        primary: "bg-primary text-primary-foreground hover:glow-hunter",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        accent: "bg-accent text-accent-foreground hover:bg-accent/80"
    };
    return (
        <button className={` ${variants[variant]} p-3 rounded-xl flex items-center gap-3 transition-all duration-300 hover:-translate-y-0.5 group w-full`}>
            <div className="w-9 h-9 rounded-lg bg-background/20 flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                <Icon className="w-4 h-4" />
            </div>
            <span className="font-display text-sm">{title}</span>
        </button>
    )
}

const QuickActions = () => {
    return (
        <div className="card-glass p-4 h-full flex flex-col animate-fade-in" style={ { animationDelay: "0.1s" } }>
            <h1 className="widget-title text-foreground text-base mb-3"> Quick Actions</h1>
            <div className="flex flex-col gap-2 flex-1">
                <ActionCard icon={Plus} title="Create Room" variant="primary" />
                <ActionCard icon={Hash} title="Join By Token" variant="secondary" />
                <ActionCard icon={Link} title="Join by Link" variant="accent" />
            </div>
        </div>
    )
}

export default QuickActions;