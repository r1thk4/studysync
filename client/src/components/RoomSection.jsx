import CreateRoomCard from "./CreateRoomCard";
import JoinByInvite from "./JoinByInviteCard";
import JoinByToken from "./JoinByTokenCard";
import RoomsDisplay from "./RoomsDisplay";

const RoomSection = () => {
    return (
        <div className="ml-0 w-[83.33%] p-6 bg-neutral-200/50 dark:bg-[#30253E]/60 backdrop-blur-md border border-white/20 dark:border-black/20 rounded-md">
            <h1 className="text-lg font-bold dark:text-midnight text-black">Collaboration Space</h1>

            {/* 3 action cards */}
            <div className="grid grid-cols-3 gap-4 mt-6 h-[25%]">
                <CreateRoomCard />
                <JoinByToken />
                <JoinByInvite />
            </div>

            {/* Public room explorer */}
            <div className="mt-8 p-4 border rounded shadow">
                <RoomsDisplay />
            </div>
        </div>
    );
}

export default RoomSection;