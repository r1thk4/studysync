import { useState } from "react";
import registerImg from "../assets/sign-up-rafiki.png";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const navigate = useNavigate();

    const [fname, setFname] = useState("");
    const [lname, setLname] = useState("");
    const [username, setUsrname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPass] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errDisplay = document.getElementById("errDis");

        const usrNameRegex = /^[a-zA-Z0-9_@]{5,15}$/
        if(!usrNameRegex.test(username)) {
            errDisplay.innerHTML = "Username must be 5-15 characters and contain only letters, numbers, or underscores.";
            return;
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(password)) {
            errDisplay.innerHTML += "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.";
            return;
        }

        if (password !== confirmPassword) {
            errDisplay.innerHTML = "Passwords do not match.";
            return;
        }

        try {
            const response = await fetch("http://localhost:5002/api/user/register", {
                method: "POST",
                headers: { "Content-Type" : "application/json"},
                body: JSON.stringify({ Fname: fname, Lname: lname, username: username, email: email, password: password}),
            });

            const data = await response.json();

            if(response.ok) {
                console.info("User successfully registered. Directing towards login page.");
                navigate('/login');
            } else {
                errDisplay.innerHTML = data.message;
            }
        } catch (error) {
            console.error("Error connecting to backend: ", error);
        }

    } 

    


    return(
        <div className="min-h-screen w-full bg-[radial-gradient(circle,#FFFFFF_0%,#C3C88C_100%)] dark:bg-[radial-gradient(circle,#121212_5%,#3F6048_98%)] flex items-center justify-center">
            <div className="min-h-[75vh] w-3/5 rounded-lg dark:bg-black bg-white flex flex-row items-center justify-center">
                <form onSubmit={handleSubmit} className="text-hunter dark:text-sage flex flex-col gap-5 text-md m-8">
                    <p id="errDis" className="text-sm text-red-800"></p>
                    <h2 className="font-heading text-2xl dark:text-sage text-hunter pl-3"> Register User</h2>
                    <div className="flex flex-row justify-evenly gap-5">
                        <input type="text" name="fname" id="fname" placeholder="First Name*" className="p-2 bg-transparent border-hunter/10 dark:border-sage/10 border-b-4 hover:border-hunter/50 dark:hover:border-sage/50 dark:placeholder:text-sage/50 dark:text-sage placeholder:text-hunter/50 text-hunter focus:outline-none focus:border-transparent dark:focus:border-transparent focus:ring-1 dark:focus:ring-sage/20 focus:ring-hunter/30 rounded-sm" onChange={(e) => setFname(e.target.value) } />
                        <input type="text" name="lname" id="lname" placeholder="Last Name*" className="p-2 bg-transparent border-hunter/10 dark:border-sage/10 border-b-4 hover:border-hunter/50 dark:hover:border-sage/50 dark:placeholder:text-sage/50 dark:text-sage placeholder:text-hunter/50 text-hunter focus:outline-none focus:border-transparent dark:focus:border-transparent focus:ring-1 dark:focus:ring-sage/20 focus:ring-hunter/30 rounded-sm" onChange ={(e) => setLname(e.target.value)} />                      
                    </div>
                    <input type="text" name="username" id="username" placeholder="Username*" className="p-2 bg-transparent border-hunter/10 dark:border-sage/10 border-b-4 hover:border-hunter/50 dark:hover:border-sage/50 dark:placeholder:text-sage/50 dark:text-sage placeholder:text-hunter/50 text-hunter focus:outline-none focus:border-transparent dark:focus:border-transparent focus:ring-1 dark:focus:ring-sage/20 focus:ring-hunter/30 rounded-sm" onChange={(e) => setUsrname(e.target.value)} />
                    <input type="text" name="email" id="email" placeholder="Email-ID*" className="p-2 bg-transparent border-hunter/10 dark:border-sage/10 border-b-4 hover:border-hunter/50 dark:hover:border-sage/50 dark:placeholder:text-sage/50 dark:text-sage placeholder:text-hunter/50 text-hunter focus:outline-none focus:border-transparent dark:focus:border-transparent focus:ring-1 dark:focus:ring-sage/20 focus:ring-hunter/30 rounded-sm" onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" name="passwd" id="passwd" placeholder="Password*" className="p-2 bg-transparent border-hunter/10 dark:border-sage/10 border-b-4 hover:border-hunter/50 dark:hover:border-sage/50 dark:placeholder:text-sage/50 dark:text-sage placeholder:text-hunter/50 text-hunter focus:outline-none focus:border-transparent dark:focus:border-transparent focus:ring-1 dark:focus:ring-sage/20 focus:ring-hunter/30 rounded-sm" onChange={(e) => setPass(e.target.value)} />
                    <input type="password" name="cnfrm" id="cnfrm" placeholder="Confirm Password*" className="p-2 bg-transparent border-hunter/10 dark:border-sage/10 border-b-4 hover:border-hunter/50 dark:hover:border-sage/50 dark:placeholder:text-sage/50 dark:text-sage placeholder:text-hunter/50 text-hunter focus:outline-none focus:border-transparent dark:focus:border-transparent focus:ring-1 dark:focus:ring-sage/20 focus:ring-hunter/30 rounded-sm" onChange={(e) => setConfirmPassword(e.target.value)}/>
                    <button className="w-1/3 text-black dark:text-white bg-hunter/70 dark:bg-sage/70 py-2 rounded-lg hover:bg-hunter dark:hover:bg-sage focus:bg-hunter/85 dark:focus:bg-sage/85 self-center mb-2">Register</button>
                </form>
                <div className="hidden md:block relative z-20 flex-1">
                    <img src={registerImg} className="w-full h-auto" ></img>
                </div>
            </div>            
        </div>
    )
}

export default Register;