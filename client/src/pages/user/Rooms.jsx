import Sidebar from "../../components/Sidebar";
import MobileHeader from "../../components/mobile/dashboard/MobileHeader";
import ThemeToggle from "../../components/dashboard/ThemeToggle";
import {
  Bell,
  Search,
  Plus,
  KeyRound,
  Users,
  Clock,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const friendsInRooms = [
  { name: "Alice", initials: "AL", room: "Organic Chemistry" },
  { name: "Ben", initials: "BN", room: "Calculus III" },
  { name: "Chloe", initials: "CH", room: "Physics Lab Prep" },
  { name: "Derek", initials: "DK", room: "Essay Writing" },
  { name: "Elena", initials: "EL", room: "Data Structures" },
];

const publicRooms = [
  {
    id: 1,
    name: "Organic Chemistry",
    topic: "Science",
    participants: 8,
    status: "Running",
    elapsed: "1h 23m",
  },
  {
    id: 2,
    name: "Calculus III",
    topic: "Math",
    participants: 5,
    status: "Break",
    elapsed: "45m",
  },
  {
    id: 3,
    name: "Essay Writing Lab",
    topic: "English",
    participants: 3,
    status: "Idle",
    elapsed: "—",
  },
  {
    id: 4,
    name: "Physics Lab Prep",
    topic: "Science",
    participants: 12,
    status: "Running",
    elapsed: "2h 10m",
  },
  {
    id: 5,
    name: "Data Structures",
    topic: "CS",
    participants: 6,
    status: "Running",
    elapsed: "32m",
  },
  {
    id: 6,
    name: "Art History Survey",
    topic: "Arts",
    participants: 2,
    status: "Idle",
    elapsed: "—",
  },
];

const recentRooms = [
  { name: "Organic Chemistry", timeSpent: "3h 20m" },
  { name: "Calculus III", timeSpent: "1h 45m" },
  { name: "Physics Lab Prep", timeSpent: "2h 10m" },
  { name: "Data Structures", timeSpent: "55m" },
];

const trendingRooms = [
  { name: "Finals Cram Session", topic: "General", participants: 24 },
  { name: "AP Biology Review", topic: "Science", participants: 18 },
  { name: "Linear Algebra Help", topic: "Math", participants: 15 },
];

const topicFilters = ["All", "Science", "Math", "CS", "English", "Arts"];

const StatusBadge = ({ status }) => {
  const styles = {
    Running: "bg-primary/15 text-primary border-primary/30",
    Break: "bg-accent/45 text-accent-foreground border-accent/30",
    Idle: "bg-muted text-muted-foreground border-border",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 border ${styles[status]}`}
    >
      {status === "Running" && (
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      )}
      {status}
    </span>
  );
};

const FriendCard = ({ name, initials, room }) => {
  return (
    <div className="card-glass p-3 min-w-[160px] flex flex-col items-center gap-2 text-center flex-shrink-0">
      {/* Avatar */}
      <div className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-xs font-bold">
        {initials}
      </div>
      {/* Info */}
      <div>
        <p className="text-sm font-bold text-foreground">{name}</p>
        <p className="text-xs text-muted-foreground truncate max-w-[120px]">
          {room}
        </p>
      </div>
      {/* Action */}
      <button className="btn-primary text-xs px-3 py-1.5 w-full">Join</button>
    </div>
  );
};

const RoomCard = ({ room }) => (
  <div className="card-glass-hover p-4 flex flex-col gap-3">
    <div className="flex items-start justify-between">
      <h4 className="font-display text-base text-foreground">{room.name}</h4>
      <StatusBadge status={room.status} />
    </div>
    <div className="flex items-center gap-2">
      <span className="px-2 py-1 rounded-full bg-accent/60 text-accent-foreground text-xs font-medium">
        {room.topic}
      </span>
    </div>
    <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto">
      <span className="flex items-center gap-1">
        <Users className="w-3.5 h-3.5" />
        {room.participants} studying
      </span>
      <span className="flex items-center gap-1">
        <Clock className="w-3.5 h-3.5" />
        {room.elapsed}
      </span>
    </div>
    <button className="btn-primary text-sm py-2 w-full mt-1">Join Room</button>
  </div>
);

const Rooms = () => {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-background">
      <MobileHeader />
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
        <header className="hidden lg:flex items-center justify-between mb-6 animate-fade-in flex-shrink-0">
          <div>
            <h1 className="font-heading text-2xl text-foreground">
              Study Rooms
            </h1>
            <p className="text-sm text-muted-foreground">
              Find a room and start studying together.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-primary flex items-center gap-2 text-sm">
              <Plus className=" w-4 h-4" /> Create Room
            </button>
            <button className="flex items-center gap-2 text-sm">
              <KeyRound className=" w-4 h-4" /> Join via Code
            </button>
            <div className="ml-2 flex items-center gap-2">
              <button className="relative p-2 rounded-xl bg-card border border-border hover:bg-muted transition-colors">
                <Bell className="w-4 h-4 text-foreground" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" />
              </button>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <div className="lg:hidden mb-4">
          <h1 className="font-heading text-xl text-foreground">
            {" "}
            Study Rooms{" "}
          </h1>
          <p className="text-sm text-muted-foreground">
            {" "}
            Find a room and start studying together.
          </p>
          <div className="flex gap-2 mt-3">
            <button className="btn-primary flex items-center gap-2 text-sm flex-1 justify-center">
              <Plus className="w-4 h-4" /> Create Room
            </button>
            <button className="flex items-center gap-2 text-sm flex-1 justify-center">
              <KeyRound className="w-4 h-4" /> Join via Code
            </button>
          </div>
        </div>

        <div
          className="relative mb-4 animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search rooms by name or topic..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            style={{ boxShadow: "var(--shadow-sm)" }}
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-3 mb-6 animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex gap-1.5 flex-wrap">
            {topicFilters.map((t, i) => (
              <button
                key={t}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  i === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-accent/70 text-accent-foreground hover:bg-accent"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="ml-auto flex gap-2">
            <select className="text-xs bg-card border border-border rounded-xl px-3 py-1.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
              <option>All Status</option>
              <option>Running</option>
              <option>Break</option>
              <option>Idle</option>
            </select>
            <select className="text-xs bg-card border border-border rounded-xl px-3 py-1.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
              <option>Most Active</option>
              <option>Most Participants</option>
              <option>Newest</option>
            </select>
          </div>
        </div>
        <section
          className="mb-6 animate-fade-in"
          style={{ animationDelay: "0.15s" }}
        >
          <h3 className="widget-title text-foreground mb-3">
            Friends Studying Now{" "}
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {friendsInRooms.map((f) => (
              <FriendCard key={f.name} {...f} />
            ))}
          </div>
        </section>
        <section
          className="mb-6 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          <h3 className="widget-title text-foreground mb-3">Public Rooms</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {publicRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </section>

        <section
          className="mb-6 animate-fade-in"
          style={{ animationDelay: "0.25s" }}
        >
          <h3 className="widget-title text-foreground mb-3">Recent Rooms</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {recentRooms.map((r) => (
              <div
                key={r.name}
                className="card-glass p-3 min-w-[180px] flex-shrink-0 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-bold text-foreground">{r.name}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {r.timeSpent}
                  </p>
                </div>
                <button className="text-xs font-medium text-primary hover:underline flex-shrink-0">
                  Rejoin
                </button>
              </div>
            ))}
          </div>
        </section>

        <section
          className="mb-6 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          <h3 className="widget-title text-foreground mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" /> Trending Rooms
          </h3>
          <div
            className="card-glass p-4"
            style={{
              backgroundImage: "var(--gradient-periwinkle)",
              backgroundSize: "200% 200%",
              backgroundPosition: "center",
              opacity: 1,
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {trendingRooms.map((r) => (
                <div
                  key={r.name}
                  className="bg-card/80 backdrop-blur-sm rounded-xl p-3 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {r.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {r.topic} · {r.participants} studying
                    </p>
                  </div>
                  <button className="p-2 rounded-lg bg-primary text-primary-foreground hover:glow-hunter transition-all">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Rooms;
