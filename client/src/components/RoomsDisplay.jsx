import { useState } from "react";


const RoomsDisplay = () => {
    const [rooms, setRooms] = useState([]);
    const [error, setError] = useState("");
    
    const getRooms = async (e) => {
        e.preventDefault();

        try{
            const response = await fetch("http://localhost:5002/api/user/rooms", {
                method: "GET",
                headers: {"Content-Type": "application/json"}
            });

            const data = await response.json();

            if(response.ok) {
                setRooms(data.rooms);
                console.info("Rooms fetched successfully.");
            } else {
                setError(data.message)
            }
        } catch (error) {
            console.error("Error connecting to backend: ", error);
            setError("Failed to fetch rooms. ");
        }
    };
    return (
        <div className="bg-white dark:bg-midnight/30 p-2">
            <h2 className="text-md">Public Rooms</h2>
           {error && <p className="text-red-800">{error}</p>}
        
            <div className="mt-2">
            {rooms.length === 0 ? (
                <p>No public rooms yet. </p>
            ) : (
                rooms.map((room) => (
                    <div key={room._id} className="border p-1 mb-1 rounded">
                        <h3 className="font-semibold">{room.name}</h3>
                        <p>{room.topic}</p>
                        <p className="text-sm text-gray-500">Active members: </p>
                    </div>
                ))
            )}
            </div>
        </div>
    );    
}

export default RoomsDisplay;