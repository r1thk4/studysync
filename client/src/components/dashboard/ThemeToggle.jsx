import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
    const [isDark, setIsDark] = useState(true);

    /* use this inside the useState if we want the screen to load the theme as per the users stored preference or device theme
    () => {
        if(typeof window !== "undefined") {
            const savedTheme = localStorage.getItem("theme");
            if(savedTheme) {
                return savedTheme === "dark";
            }
            return window.matchMedia("(prefers-color-scheme: dark)").matches;
        }
        return true;
    } */

    useEffect( () => {
        document.documentElement.classList.add("dark");
    }, []);

    const toggleTheme = () => {
        setIsDark(!isDark);
        document.documentElement.classList.toggle("dark");
    };

    return(
        <button onClick={toggleTheme} className="p-2 rounded-xl border border-border hover:bg-muted transition-all duration-300 group" aria-label="Toggle Theme">
            {isDark ? (
                <Sun className="w-4 h-4 text-accent group-hover:rotate-45 transition:transform duration-300" />
            ) : (
                <Moon className="w-4 h-4 text-midnight group-hover:rotate-45 transition-transform duration-300" />
            )}
        </button>
    );
}

export default ThemeToggle;