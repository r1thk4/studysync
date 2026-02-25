import Sidebar from "../../components/Sidebar";
import MobileHeader from "../../components/mobile/dashboard/MobileHeader";
import ThemeToggle from "../../components/dashboard/ThemeToggle";
import {
  Bell,
  Clock,
  Flame,
  BookOpen,
  BarChart3,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

const summaryStats = [
  { label: "Study Time (Week)", value: "18h 35m", icon: Clock },
  { label: "Sessions Completed", value: "23", icon: CheckCircle2 },
  { label: "Current Streak", value: "12 days", icon: Flame },
  { label: "Top Topic", value: "Mathematics", icon: BookOpen },
];
const weeklyHours = [
  { day: "Mon", hours: 3.2 },
  { day: "Tue", hours: 4.5 },
  { day: "Wed", hours: 2.1 },
  { day: "Thu", hours: 3.8 },
  { day: "Fri", hours: 2.6 },
  { day: "Sat", hours: 1.5 },
  { day: "Sun", hours: 0.9 },
];
const monthlyTrend = [
  { week: "W1", hours: 14 },
  { week: "W2", hours: 18 },
  { week: "W3", hours: 12 },
  { week: "W4", hours: 20 },
];
const heatmapData = Array.from({ length: 4 }, () =>
  Array.from({ length: 7 }, () => Math.floor(Math.random() * 5)),
);
const insights = [
  "You study most on Tuesdays — 4.5 hours on average.",
  "Your longest sessions happen in the evening (7–10 PM).",
  "You averaged 42 minutes per session this week.",
  "Mathematics is your most consistent topic — 5 sessions.",
  "You studied 15% more this week compared to last week.",
];
const favoriteSubjects = [
  { name: "Mathematics", percentage: 42 },
  { name: "Computer Science", percentage: 31 },
  { name: "Physics", percentage: 27 },
];
const roomsJoined = [
  { name: "Calculus III", sessions: 8, totalTime: "6h 20m" },
  { name: "Data Structures", sessions: 5, totalTime: "4h 10m" },
  { name: "Organic Chemistry", sessions: 4, totalTime: "3h 45m" },
  { name: "Physics Lab Prep", sessions: 3, totalTime: "2h 30m" },
];
const activityTimeline = [
  {
    room: "Calculus III",
    topic: "Math",
    duration: "1h 12m",
    time: "2 hours ago",
    completed: true,
  },
  {
    room: "Data Structures",
    topic: "CS",
    duration: "45m",
    time: "5 hours ago",
    completed: true,
  },
  {
    room: "Organic Chemistry",
    topic: "Science",
    duration: "30m",
    time: "Yesterday",
    completed: false,
  },
  {
    room: "Physics Lab Prep",
    topic: "Science",
    duration: "1h 30m",
    time: "Yesterday",
    completed: true,
  },
  {
    room: "Essay Writing Lab",
    topic: "English",
    duration: "55m",
    time: "2 days ago",
    completed: true,
  },
];
const intensityClasses = [
  "bg-muted",
  "bg-primary/25",
  "bg-primary/50",
  "bg-primary/75",
  "bg-primary",
];
const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];

import { useEffect, useState } from "react";

const Progress = ({ value, className = "" }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(value);
    }, 100);
    return () => clearTimeout(timer);
  }, [value]);

  const safeValue = Math.min(Math.max(value, 0), 100);

  return (
    <div
      className={`w-full rounded-full overflow-hidden ${className}`}
    >
      <div
        className="h-full bg-primary transition-all duration-700 ease-in-out"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
};

const History = () => {
  const maxHours = Math.max(...weeklyHours.map((d) => d.hours));
  const maxMonthly = Math.max(...monthlyTrend.map((d) => d.hours));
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
              {" "}
              Your Study History
            </h1>
            <p className="text-sm text-muted-foreground">
              {" "}
              Track your growth and patterns over time.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-xl bg-card border border-border hover:bg-muted transition-colors">
              <Bell className="w-4 h-4 text-foreground" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" />
            </button>
            <ThemeToggle />
          </div>
        </header>

        <div className="lg:hidden mb-4">
          <h1 className="font-display text-xl text-foreground">
            {" "}
            Your Study History
          </h1>
          <p className="text-sm text-muted-foreground">
            Track your growth and patterns over time.
          </p>
        </div>

        <section
          className="mb-6 animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          <div className="card-glass p-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {summaryStats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display text-lg text-foreground leading-tight">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="mb-6 animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          <h3 className="widget-title text-foreground mb-3 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-primary" /> Study Trends
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card-glass p-4">
              <p className="text-sm font-bold text-foreground mb-3">
                Weekly Hours
              </p>
              <div className="flex items-end gap-2 h-32">
                {weeklyHours.map((d) => (
                  <div
                    key={d.day}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <span className="text-[10px] text-muted-foreground">
                      {d.hours}h
                    </span>
                    <div
                      className="w-full rounded-t-lg bg-primary/80 transition-all duration-300 hover:bg-primary"
                      style={{ height: `${(d.hours / maxHours) * 100}%` }}
                    />
                    <span className="text-[10px] text-muted-foreground">
                      {d.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-glass p-4">
              <p className="text-sm font-bold text-foreground mb-3">
                Monthly Trend
              </p>
              <div className="h-32 flex items-end gap-1 relative">
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <polyline
                    points={monthlyTrend
                      .map(
                        (d, i) =>
                          `${(i / (monthlyTrend.length - 1)) * 100}, ${100 - (d.hours / maxMonthly) * 80}`,
                      )
                      .join(" ")}
                    fill="none"
                    stroke="hsl(135 23% 33%)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  <polyline
                    points={`0, 100 ${monthlyTrend.map((d, i) => `${(i / (monthlyTrend.length - 1)) * 100}, ${100 - (d.hours / maxMonthly) * 80}`).join(" ")} 100, 100`}
                    fill="hsl(135, 23%, 33%, 0.1)"
                    stroke="none"
                  />
                </svg>
                {monthlyTrend.map((d, i) => (
                    <div key={d.week} className="flex-1 flex flex-col items-center justify-end h-full relative z-10">
                        <div className="w-2.5 h-2.5 rounded-full bg-primary border-2 border-card" style={{ marginBottom: `${(d.hours / maxMonthly) * 80}%`}} />
                        <span className="text-[10px] text-muted-foreground absolute bottom-0">{d.week}</span>
                    </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-2">Avg Session: 48 min</p>
            </div>
            <div className="card-glass p-4 lg:col-span-2">
                <p className="text-sm font-bold text-foreground mb-3">Activity Heatmap</p>
                <div className="flex flex-col gap-1">
                    <div className="flex gap-1 mb-1 ml-12">
                        {dayLabels.map((label, i) => (
                            <div key={i} className="w-5 h-3 text-[9px] text-muted-foreground text-center"> {label} </div>
                        ))}
                    </div>
                    {heatmapData.map((week, weekIndex) => (
                        <div key={weekIndex} className="flex items-center gap-1">
                            <span className="text-[9px] text-muted-foreground w-10 text-right">W{weekIndex+1}</span>
                            <div className="flex gap-1">
                                {week.map((intensity, dayIndex) => (
                                    <div key={dayIndex} className={`heatmap-cell w-5 h-5 ${intensityClasses[intensity]}` }/>
                                ))}
                            </div>
                        </div>
                    ))}
                    <div className="flex items-center justify-end gap-1 pt-2">
                        <span className="text-[9px] text-muted-foreground">More</span>
                    </div>
                </div>
            </div>
          </div>
        </section>

        <section className="mb-6 animate-fade-in" style={{ animationDelay:"0.1s" }}>
            <h3 className="widget-title text-foreground mb-3 flex items-center gap-2">Your Study Patterns</h3>
            <div className="card-glass p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {insights.map((insight, i) => (
                        <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-muted/50 transition-colors hover:bg-muted/80">
                            <TrendingUp className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-foreground">{insight}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        <section className="mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <h3 className="widget-title text-foreground mb-3">Favorite Subjects</h3>
          <div className="card-glass p-4">
            <div className="space-y-4">
              {favoriteSubjects.map((subject) => (
                <div key={subject.name} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-foreground">{subject.name}</span>
                    <span className="text-xs text-muted-foreground">{subject.percentage}%</span>
                  </div>
                  <Progress value={subject.percentage} className="h-2.5 bg-muted rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </section>

         <section className="mb-6 animate-fade-in" style={{ animationDelay: "0.25s" }}>
          <h3 className="widget-title text-foreground mb-3">Rooms You've Joined</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {roomsJoined.map((room) => (
              <div key={room.name} className="card-glass-hover p-4 flex flex-col gap-2">
                <p className="text-sm font-bold text-foreground">{room.name}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{room.sessions} sessions</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {room.totalTime}
                  </span>
                </div>
                <button className="btn-primary text-xs py-1.5 mt-auto">Rejoin</button>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <h3 className="widget-title text-foreground mb-3">Activity Timeline</h3>
          <div className="card-glass p-4">
            <div className="space-y-0">
              {activityTimeline.map((entry, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 py-3 border-b border-border/50 last:border-0"
                >
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center pt-1">
                    <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${entry.completed ? "bg-primary" : "bg-muted-foreground/40"}`} />
                    {i < activityTimeline.length - 1 && (
                      <div className="w-px h-full bg-border/50 mt-1" />
                    )}
                  </div>
                  {/* Content */}
                  <div className="flex-1 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-foreground">{entry.room}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-accent/20 text-accent-foreground">
                      {entry.topic}
                    </span>
                    {entry.completed && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/15 text-primary flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Completed
                      </span>
                    )}
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-foreground font-medium">{entry.duration}</p>
                    <p className="text-[10px] text-muted-foreground">{entry.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default History;
