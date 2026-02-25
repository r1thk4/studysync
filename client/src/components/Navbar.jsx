import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ active }) => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    return (
        <nav className="fixed w-full top-0 left-0 z-50 backdrop-blur-md bg-white/40 dark:bg-neutral-900/40 text-hunter dark:text-sage">
            <div className="max-w-7xl m-auto px-6 py-4 flex items-center justify-between">
                <h1 className="font-heading text-2xl cursor-pointer text-midnight dark:text-periwinkle ml-1" onClick={() => navigate("/")}> StudySync </h1>
                <div className="hidden md:flex items-center font-body text-midnight dark:text-periwinkle space-x-8">
                    <button className={`hover:text-hunter transition ${active === "home" ? "text-hunter dark:text-sage font-semibold" : ""}`} onClick={() =>document.getElementById("home")?.scrollIntoView({behavior: "smooth",})}>Home</button>
                    <button className={`hover:text-hunter transition ${active === "features" ? "text-hunter dark:text-sage font-semibold" : ""}`} onClick={() =>document.getElementById("features")?.scrollIntoView({behavior: "smooth",})}>Features</button>
                    <button className={`hover:text-hunter transition ${active === "contact" ? "text-hunter dark:text-sage font-semibold" : ""}`} onClick={() =>document.getElementById("contact")?.scrollIntoView({behavior: "smooth",})}>Contact</button>
                    <button className="px-4 py-2 border border-hunter font-semibold text-hunter dark:text-sage dark:border-sage rounded-lg hover:bg-hunter hover:dark:bg-sage hover:text-white transition" onClick={() =>navigate("/login")}>Login</button>
                    <button className="px-4 py-2 bg-hunter text-white font-semibold rounded-lg hover:bg-sage hover:text-hunter transition" onClick={() =>navigate("/register")}>Sign In</button>
                </div>

                <div className="md:hidden">
                    <button onClick={()=> setOpen(!open)}>
                        <svg className="w-7 h-7" fil="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            {open ? (<path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />)
                            : (<path strokeinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>)}
                        </svg>
                    </button>
                </div>
            </div>    
            {open && (
                <div className="md:hidden px-6 py-4 space-y-4 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-md border-t border-white/10 dark:border-white/10">
                <button className="block w-full text-left font-body hover:text-hunter transition" onClick={() => navigate("/")}>
                    Home
                </button>

                <button className="block w-full text-left font-body hover:text-hunter transition" onClick={() => navigate("/features")}>
                    Features
                </button>

                <button className="block w-full text-left font-body hover:text-hunter transition" onClick={() => navigate("/contact")}>
                    Contact
                </button>
                <div className="flex flex-row gap-3">
                    <button
                        className="block max-w-2xl text-left px-4 py-2 border border-hunter text-hunter rounded-lg hover:bg-hunter hover:text-white transition"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>

                    <button
                        className="block max-w-2xl text-left px-4 py-2 bg-hunter text-white rounded-lg hover:bg-[#2e513c] transition"
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </button>
                </div>
                </div>
            )}        
        </nav>
    )
}

export default Navbar;