import { Home, Users, History, UserCircle, DoorOpen } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const NavItem = ({ icon: Icon, label, path, active }) => {
    const navigate = useNavigate();
    return (
        <button className={`nav-link w-full py-2.5 ${active ? "active" : ""}`}
            onClick={ () => navigate(path)
        }>
            <Icon className="w-4 h-4" />
            <span className="font-medium text-sm font-body">{label}</span>
        </button>
    )
}

const Sidebar = () => {
    const location = useLocation();
    const isactive = (path) => location.pathname === path;
    return(
       <aside className="w-56 h-full bg-sidebar flex flex-col p-3 animate-slide-in-left flex-shrink-0">
        <div className="flex items-center gap-2 px-3 py-4 mb-2 justify-center">
            <h1 className="font-heading text-xl text-sidebar-foreground tracking-wide"> StudySync </h1>
        </div>
        <nav className="flex-1 space-y-1">
            <NavItem icon={Home} label="Home" path="/dashboard" active={isactive("/dashboard")} />
            <NavItem icon={DoorOpen} label="Rooms" path="/rooms" active={isactive("/rooms")} />
            <NavItem icon={History} label="History" path="/history" active={isactive("/history")} />
            <NavItem icon={Users} label="Friends" path="/friends" active={isactive("/friends")} />
            <NavItem icon={UserCircle} label="Profile" path="/profile" active={isactive("/profile")} />
        </nav>
       </aside>
    );
}

export default Sidebar;