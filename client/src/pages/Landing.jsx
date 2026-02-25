import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import LearningSvg from '../assets/learning-sketchingsh.svg';
import ContactSvg from '../assets/profile-data_xkr9.svg'

const Landing = () => {
  const navigate = useNavigate();

  const [active, setActive] = useState("home");

    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if(entry.isIntersecting){
                    setActive(entry.target.id);
                }
            });
        },
        {threshold: 0.4}
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
    }, []);

  return (
    <div className="min-h-screen w-full bg-white dark:bg-neutral-900 text-black dark:text-black overflow-x-hidden">
      <Navbar active={active} />
      <section id="home" className="relative min-h-screen flex flex-row items-center justify-between px-6 
                    bg-[linear-gradient(to_bottom,#FFFFFF_5%,#CBD9FF_98%)] dark:bg-[linear-gradient(to_bottom,#121212_5%,#30253E_98%)]
                    border-none overflow-x-clip">

        {/* LEFT SIDE — TEXT BLOCK */}
        <div className="relative z-20 max-w-xl">
            <h1 className="font-heading  text-midnight dark:text-periwinkle text-6xl md:text-7xl lg:text-8xl mb-10 text-left px-6">
            StudySync
            </h1>

            <h2 className="font-text text-midnight dark:text-periwinkle text-2xl md:text-3xl lg:text-4xl mb-5 text-left px-6">
            Real-Time Collaborative Focus
            </h2>

            <p className="font-body text-lg dark:text-white md:text-xl mb-8 text-justify px-6">
            Work together in virtual study rooms with synchronized timers, shared goal boards, and live chat. 
            Study smarter, together.
            </p>

            <div className="space-x-4 px-6">
            <button
                className="px-6 py-3 font-semibold bg-hunter text-white rounded-lg hover:bg-sage hover:text-hunter hover:font-bold transition"
                onClick={() => navigate('/register')}
            >
                Get Started
            </button>

            <button
                className="px-6 py-3 font-semibold border border-hunter text-hunter dark:text-sage dark:border-sage rounded-lg hover:bg-hunter dark:hover:bg-sage hover:text-white transition"
                onClick={() => navigate('/login')}
            >
                Login
            </button>
            </div>
        </div>

        {/* RIGHT SIDE — SVG IMAGE */}
        <div className="relative z-20 hidden lg:block pr-10">
            <img 
            src={LearningSvg} 
            alt="Study illustration" 
            className="w-[500px] h-auto drop-shadow-xl"
            />
        </div>

    </section>
    <section id='features' className='py-20 px-6 -mt-3 bg-white dark:bg-midnight/40  text-hunter dark:text-sage'>
        <div className='max-w-6xl mx-auto text-center mb-16'>
            <h2 className='font-heading text-4xl md:text-5xl mb-2'>Features</h2>
            <p className='font-body text-lg md:text-xl text-hunter/70 dark:text-sage/60'>Everything you need to study smarter with your peers, in real time.</p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

        {/* Feature 1 */}
        <div className="p-8 rounded-xl bg-sage/40 shadow-sm hover:shadow-md dark:bg-midnight transition-transform duration-300 hover:-translate-y-2">
            <h3 className="font-heading dark:text-periwinkle text-2xl mb-3">Synchronized Timer</h3>
            <p className="font-body text-midnight/80 dark:text-sage/80">
                Start, pause, or reset the session timer — every participant’s screen updates instantly.
                Real-time coordination keeps everyone focused together.
            </p>
        </div>

        {/* Feature 2 */}
        <div className="p-8 rounded-xl bg-sage/40 shadow-sm hover:shadow-md dark:bg-midnight transition-transform duration-300 hover:-translate-y-2">
            <h3 className="font-heading dark:text-periwinkle text-2xl mb-3">Shared Goal Board</h3>
            <p className="font-body text-midnight/80 dark:text-sage/80">
                Add your daily goals and track progress inside your study room. Stay accountable with
                peers who are working on similar tasks.
            </p>
        </div>

        {/* Feature 3 */}
        <div className="p-8 rounded-xl bg-sage/40 shadow-sm hover:shadow-md dark:bg-midnight transition-transform duration-300 hover:-translate-y-2">
            <h3 className="font-heading dark:text-periwinkle text-2xl mb-3">Live Room Chat</h3>
            <p className="font-body text-midnight/80 dark:text-sage/80">
                Discuss concepts, share updates, and stay connected with your study partners.
                A simple, fast chat designed for focused sessions.
            </p>
        </div>

        {/* Feature 4 */}
        <div className="p-8 rounded-xl bg-sage/40  shadow-sm hover:shadow-md dark:bg-midnight transition-transform duration-300 hover:-translate-y-2">
            <h3 className="font-heading dark:text-periwinkle text-2xl mb-3">Real-Time User Presence</h3>
            <p className="font-body text-midnight/80 dark:text-sage/80">
                See who joins or leaves instantly. Study rooms adjust dynamically as students
                collaborate throughout their sessions.
            </p>
        </div>

        {/* Feature 5 */}
        <div className="p-8 rounded-xl bg-sage/40 shadow-sm hover:shadow-md dark:bg-midnight transition-transform duration-300 hover:-translate-y-2">
            <h3 className="font-heading dark:text-periwinkle text-2xl mb-3">Room History & Focus Stats</h3>
            <p className="font-body text-midnight/80 dark:text-sage/80">
                Track total focus time per room and view past study sessions. Perfect for journaling
                and long-term productivity insights.
            </p>
        </div>

        {/* Feature 6 */}
        <div className="p-8 rounded-xl bg-sage/40 dark:bg-midnight shadow-sm hover:shadow-md transition-transform duration-300 hover:-translate-y-2">
            <h3 className="font-heading dark:text-periwinkle text-2xl mb-3">Clean & Minimal Interface</h3>
            <p className="font-body text-midnight/80 dark:text-sage/80">
                Designed to reduce distraction and keep you immersed in your workflow. Modern,
                smooth, and intuitive UI.
            </p>
        </div>
    </div>
    </section>
    <section id='contact' className='py-20 px-6 bg-hunter/40'>  
        <div className="max-w-5xl mx-auto text-center">
            <h2 className="font-heading text-4xl md:text-5xl mb-6 dark:text-periwinkle/80">Contact Us</h2>
            <p className="font-body text-lg md:text-xl text-midnight/70 dark:text-periwinkle/70 mb-12">
                Have a question, feedback, or collaboration idea? We'd love to hear from you.
            </p>
        </div>

        {/* Flex Container */}
        <div className='w-full flex flex-col lg:flex-row items-center justify-between lg:justify-between'>

            {/* LEFT — IMAGE */}
            <div className="relative z-20 hidden lg:block pl-10">
                <img 
                src={ContactSvg} 
                alt="Study illustration" 
                className="w-[500px] h-auto drop-shadow-xl"
                />
            </div>

            {/* RIGHT — FORM */}
            <div className="max-w-3xl mx-auto w-1/2">
                <form className="grid grid-cols-1 gap-6">
                
                <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full p-4 rounded-lg bg-white dark:bg-hunter/50 border border-hunter/40 text-midnight dark:text-sage focus:outline-none focus:ring-2 focus:ring-hunter"
                />

                <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full p-4 rounded-lg bg-white dark:bg-hunter/50 border border-hunter/40 text-midnight dark:text-sage focus:outline-none focus:ring-2 focus:ring-hunter"
                />

                <textarea
                    placeholder="Your Message"
                    rows="5"
                    className="w-full p-4 rounded-lg bg-white dark:bg-hunter/50 border border-hunter/40 text-midnight dark:text-sage focus:outline-none focus:ring-2 focus:ring-hunter"
                ></textarea>

                <button
                    className="px-6 py-3 bg-hunter text-white rounded-lg hover:bg-[#2e513c] transition"
                >
                    Send Message
                </button>
                </form>
            </div> 
        </div>
      </section>
    </div>
  );
};

export default Landing;
