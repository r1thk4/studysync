import Sidebar from "../../components/Sidebar";
import ThemeToggle from "../../components/dashboard/ThemeToggle";
import QuickActions from "../../components/dashboard/QuickActions";
import ActiveSessions from "../../components/dashboard/ActiveSessions";
import SocialList from "../../components/dashboard/SocialList";
import StreakWidget from "../../components/dashboard/StreakWidget";
import Heatmap from "../../components/dashboard/Heatmap";
import TodoWidget from "../../components/dashboard/TodoWidget";
import MobileHeader from "../../components/mobile/dashboard/MobileHeader";
import { Search, Bell } from "lucide-react";

const Dashboard = () => {
    return(
        <div className="flex flex-col lg:flex-row min-h-screen lg:h-screen bg-background lg:overflow-hidden">
            <MobileHeader /> 
            <div className="hidden lg:block">
                <Sidebar />
            </div>
            <main className=" flex-1 p-4 flex flex-col lg:h-screen lg:overflow-hidden">
                <header className="hidden lg:flex items-center justify-between mb-4 animate-fade-in flex-shrink-0">
                    <div>
                        <h1 className="text-2xl text-foreground font-heading"> Welcome Back, Student!</h1>
                        <p className="text-sm text-muted-foreground "> Ready to crush your goals today? </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />  
                        <input type="text" placeholder="Search..." className="pl-9 pr-3 py-2 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 w-48 transition-all" />
                      </div>  
                      <button className="relative p-2 rounded-xl bg-card border border-border hover:bg-muted transition-colors ">
                        <Bell className="w-4 h-4 text-foreground"/>
                        {/* for when notifications present -  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" /> */}
                      </button>
                      <ThemeToggle />
                    </div>
                </header>
                <div className="lg:hidden mb-4">
                    <h1 className="font-heding text-xl text-foreground"> Welcome back!</h1>
                    <p className="text-sm text-muted-foreground"> Ready to crush your goals?</p>
                </div>
                {/* Dashboard Grid */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-rows-2 lg:grid-cols-12 gap-2 lg:min-h-0">
                    <div className="lg:col-span-3 lg:row-start-1"> <QuickActions/> </div>
                    <div className="lg:col-span-5 lg:row-start-1"> <ActiveSessions/> </div>
                    <div className="lg:col-span-4 lg:row-start-1"> <SocialList/> </div>
                    <div className="lg:col-span-3 lg:row-start-2"> <StreakWidget/> </div>
                    <div className="lg:col-span-5 lg:row-start-2"> <Heatmap/> </div>
                    <div className="lg:col-span-4 lg:row-start-2"> <TodoWidget/> </div>                    
                </div>
            </main>
        </div>        
    );
}

export default Dashboard;