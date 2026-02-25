import { useState } from "react";
import { CirclePlus, X } from "lucide-react"; // Added X for the close icon

const CreateRoomCard = () => {
    const [open, setOpen] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault(); 
        setOpen(false);
    }

    return (
        <>
            <div onClick={() => setOpen(true)} className="flex flex-col items-center bg-white/80 dark:bg-midnight/30 rounded-md hover:bg-slate-400/10 hover:cursor-pointer dark:hover:bg-midnight/80 p-2 transition-all duration-300 hover:-translate-y-1" >
                <p className="text-black dark:text-periwinkle/80 text-lg font-semibold text-center mb-2"> Create room </p>
                
                <div className="relative p-2">
                    <CirclePlus className="w-auto h-16 text-sage dark:text-midnight transition-colors" />
                </div>
                
                <p className="text-black/70 dark:text-periwinkle/60 text-xs text-center mt-2"> Host a new study session </p>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setOpen(false)}> </div>

                    <div className="relative w-[90%] max-w-lg bg-white dark:bg-[#30253E] rounded-xl shadow-2xl border border-black/10 dark:border-white/10 overflow-hidden animate-in fade-in zoom-in duration-200">
                        
                        <div className="flex items-center justify-between p-6 border-b border-black/5 dark:border-white/10">
                            <h3 className="text-xl font-bold text-hunter dark:text-periwinkle"> Create Room </h3>
                            <button onClick={() => setOpen(false)} className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-black dark:text-white" >
                                <X size={24} className="text-black dark:text-white"/>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-6">
                            
                            <div className="space-y-4">
                                <input 
                                    type="text" 
                                    name="rname" 
                                    placeholder="Room Name*" 
                                    className="w-full p-2 bg-transparent border-b-2 border-hunter/20 dark:border-sage/20 focus:border-hunter dark:focus:border-sage outline-none text-hunter dark:text-white placeholder:text-hunter/50 dark:placeholder:text-sage/50 transition-colors"
                                    required 
                                />
                                <input 
                                    type="text" 
                                    name="topic" 
                                    placeholder="Topic (e.g. Math, History)" 
                                    className="w-full p-2 bg-transparent border-b-2 border-hunter/20 dark:border-sage/20 focus:border-hunter dark:focus:border-sage outline-none text-hunter dark:text-white placeholder:text-hunter/50 dark:placeholder:text-sage/50 transition-colors"
                                />
                            </div>

                            <div className="flex flex-row gap-6 justify-start text-sm font-medium text-black/70 dark:text-white/80">
                                <label className="flex items-center gap-2 cursor-pointer hover:text-hunter dark:hover:text-sage">
                                    <input type="radio" name="visibility" value="public" defaultChecked className="accent-hunter dark:accent-sage" />
                                    Public
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer hover:text-hunter dark:hover:text-sage">
                                    <input type="radio" name="visibility" value="private" className="accent-hunter dark:accent-sage" />
                                    Private
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer hover:text-hunter dark:hover:text-sage">
                                    <input type="radio" name="visibility" value="personal" className="accent-hunter dark:accent-sage" />
                                    Personal
                                </label>
                            </div>

                            <button 
                                type="submit" 
                                className="mt-2 w-full bg-hunter text-white dark:bg-sage dark:text-midnight font-bold py-3 rounded-lg hover:opacity-90 transition-opacity shadow-lg"
                            > 
                                Create Room
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default CreateRoomCard;