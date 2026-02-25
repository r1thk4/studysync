import { MessageCircle } from 'lucide-react';

const Friends = ({name, status, activity, avatar}) => {
    const statusColors = {
    online: "bg-green-500",
    studying: "bg-primary",
    offline: "bg-muted-foreground/50",
    };
    return (
        <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors group">
            <div className="relative flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-secondary items-center justify-center flex text-md"> {avatar}</div>
                <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-card ${statusColors[status]}`}></div>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{name}</p>
                <p className="text-[10px] text-muted-foreground truncate">{activity || status}</p>
            </div>
            <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-md hover:bg-primary/10 text-primary transition-all">
                <MessageCircle className="w-5 h-5" />
            </button>
        </div>
    )
}

const SocialList = () => {
    const friends = [
        { name: "Alex Chen", status: "studying", activity: "Finals Prep", avatar: "🧑‍💻" },
        { name: "Maya Johnson", status: "online", avatar: "👩‍🎨" },
        { name: "Sam Rivera", status: "studying", activity: "Math Study", avatar: "🧑‍🔬" },
        { name: "Jordan Kim", status: "offline", avatar: "🧑‍🎓" },
    ];
    const onlineCount = friends.filter(f => f.status !== "offline").length;
    return (
        <div className="flex flex-col h-full p-4 card-glass animate-fade-in" style={{animationDelay: "0.3s"}}>
            <div className="flex items-center justify-between mb-3">
                <h1 className="widget-title text-foreground text-base">Study Circle</h1>
                <p className="text-xs text-muted-foreground">{onlineCount} online</p>
            </div>
            <div className="flex flex-col flex-1 overflow-auto">
                {friends.map((friend, index) => (
                    <Friends key={index} {...friend} />
                    ))}
            </div>
            <div className="flex items-center justify-center">
                <button className="mt-2 py-1.5 text-xs text-primary hover:text-primary/80 transition-colors">View all</button>
            </div>
        </div>
    )
}

export default SocialList;
