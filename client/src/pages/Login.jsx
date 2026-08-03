import { useState } from "react";
import loginImg from "../assets/online-learning_tgmv.svg";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:5002/api/user/login",{ method: "POST", headers: { "Content-Type": "application/json", }, body: JSON.stringify({ loginInput: username, password: password }),
            });

            const data = await response.json();

            if(response.ok) {
                localStorage.setItem("token", data.token);
                 localStorage.setItem("userId", data._id);   
                localStorage.setItem("username", data.username);
                navigate('/dashboard');
            } else {
                const errmsg = document.getElementById('error');
                error.innerHTML = data.message;
            }
        } catch (err) {
            console.error("Error connecting to backend: ", err);
        }
    };

    return(
        <div className="min-h-screen w-full bg-[linear-gradient(to_top,#FFFFFF_5%,#CBD9FF_98%)] dark:bg-[linear-gradient(to_top,#121212_5%,#30253E_98%)] flex items-center justify-center">
            <div className="min-h-[70vh] w-3/4 rounded-xl bg-white dark:bg-black/50 mx-auto flex items-center justify-center">
                
                <div className="flex flex-row gap-2">
                    <div className="hidden md:block relative z-20 m-8">
                    <img src={loginImg}></img>
                    </div>
                    <form onSubmit={handleSubmit} className="flex w-3/4 px-7 flex-col gap-1 font-body dark:text-periwinkle/70 text-midnight py-5">
                        <h2 className="font-heading text-hunter dark:text-sage text-3xl mb-4">Login</h2>
                        <label htmlFor="usr" className="text-sm">Username/Email</label>
                        <div className="text-red-800" id="error"></div>
                        <input type="text" id="usr" className="border-box bg-transparent p-1 pt-3 pl-3 border:periwinkle/60 dark:border-midnight/50 border-b-4 dark:hover:border-midnight focus:outline-none focus:border-transparent focus:ring-1 dark:focus:ring-midnight/60 hover:border-periwinkle dark:focus:border-transparent
                        focus:ring-periwinkle/60 mb-8" onChange={(e) => setUsername(e.target.value)}></input>
                        <label htmlFor="pswd" className="text-sm">Password</label>
                        <input type="password"  id="pswd" 
                        className="border-box bg-transparent p-1 pt-3 pl-3 border:periwinkle/60 dark:border-midnight/50 border-b-4 dark:hover:border-midnight focus:outline-none focus:border-transparent dark:focus:border-transparent focus:ring-1 dark:focus:ring-midnight/60 hover:border-periwinkle
                        focus:ring-periwinkle/60 mb-8" onChange={(e) => setPassword(e.target.value)}></input>
                        <button type="submit" className="w-1/3 bg-periwinkle/70 dark:bg-midnight/70 py-2 rounded-lg hover:bg-periwinkle dark:hover:bg-midnight focus:bg-periwinkle/85 dark:focus:bg-midnight/85 self-center mb-2">Log In</button>
                        <button className="text-xs text-left
                          dark:text-sage bg:transparent text-hunter hover:text-hunter/60 dark:hover:text-sage/60 underline" onClick={() => navigate('/register')}>New user? Sign up here!</button>
                    </form>
                </div>                
            </div>
        </div>
    );
}

export default Login;