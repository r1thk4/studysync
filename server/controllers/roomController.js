const Room = require('../models/Room');
const crypto = require('crypto');

const createRoom = async (req, res) => {
    const { name, topic, type } = req.body;

    if (!name || !type) {
        return res.status(400).json({ message: "Missing required fields" });
    }

    const newRoom = await Room.create({
        name,
        topic: topic || "",
        createdBy: req.user._id,
        type: type,
        admin: [req.user._id],
        members: [req.user._id]
    });
    if(tyoe === 'public') {
        newRoom.token = crypto.randomBytes(3).toString("hex");
    }
    
    if (type === 'private') {
        newRoom.inviteToken = crypto.randomUUID();
    }

    await newRoom.save();

    return res.status(201).json({
        room: newRoom,
        inviteLink: type === 'private'
            ? `${process.env.FRONTEND_URL}/join/${newRoom._id}?invite=${newRoom.inviteToken}`
            : null,
        token : newRoom.token || null    
    });
};

const getAllRoom = async (req, res) => {
    try {
        const rooms = await Room.find();
        return res.status(200).json(rooms);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getRoomById = async (req, res) => {
    try {
        const room = await Room.findById(req.params.id);
        if (!room)
            return res.status(404).json({ message: "Room not found" });

        return res.status(200).json(room);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const joinRoom = async (req, res) => {
    const roomId = req.params.id;
    const userId = req.user._id;
    const invite = req.query.invite;

    try {
        const room = await Room.findById(roomId);
        if (!room)
            return res.status(404).json({ message: "Room not found" });

        const alreadyMember = room.members.some(
            id => id.toString() === userId.toString()
        );

        if (alreadyMember)
            return res.status(400).json({ message: "User already present in the room" });

        if (room.type === 'public') {
            room.members.push(userId);
            await room.save();
            return res.status(200).json({ message: "Joined public room", room });
        }

        if (room.type === 'private') {
            if(!invite || invite !== room.inviteToken) 
                return res.status(403).json({ message: "Invalid or missing invite token" });
            room.members.push(userId);
            await room.save();
            return res.status(200).json({ message: "Joined private room", room });
        }
            
        if(room.type === 'personal') {
            if(userId.toString() !== room.createdBy.toString()) {
                return res.status(403).json({ message: "This is a personal room. Accessible only by the creator"});
            }
            return res.status(200).json({ message: "Loaded personal room", room });
        }
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const joinByToken = async (req, res) => {
    const { token } = req.body;
    const userId = req.user._id;

    try {
        const room = await Room.findOne({ token });
        if (!room) return res.status(404).json({ message: "Invalid token" });

        if (room.type !== "public")
            return res.status(400).json({ message: "Only public rooms support token join" });

        const alreadyMember = room.members.some(id => id.toString() === userId.toString());
        if (alreadyMember) return res.status(400).json({ message: "Already a member" });

        room.members.push(userId);
        await room.save();

        return res.status(200).json({ message: "Joined via token", room });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const changeAdmin = async (req, res) => {
    const roomId = req.params.id;
    const { newAdminId } = req.body;

    if (!newAdminId)
        return res.status(400).json({ message: "New admin ID required" });

    try {
        const room = await Room.findById(roomId);
        if (!room)
            return res.status(404).json({ message: "Room not found" });

        const requesterIsAdmin = room.admin.some(
            id => id.toString() === req.user._id.toString()
        );
        if (!requesterIsAdmin)
            return res.status(403).json({ message: "Only admins can add admins" });

        const isMember = room.members.some(
            id => id.toString() === newAdminId.toString()
        );
        if (!isMember)
            return res.status(400).json({ message: "User must be a member" });

        const alreadyAdmin = room.admin.some(
            id => id.toString() === newAdminId.toString()
        );
        if (alreadyAdmin)
            return res.status(400).json({ message: "User already admin" });

        room.admin.push(newAdminId);
        await room.save();

        return res.status(200).json({ message: "Admin added", admins: room.admin, newAdminId });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const leaveRoom = async (req, res) => {
    const roomId = req.params.id;
    const userId = req.user._id;

    let transferred = false;
    let newAdminId = null;

    try {
        const room = await Room.findById(roomId);
        if (!room)
            return res.status(404).json({ message: "Room not found" });

        room.members = room.members.filter(
            id => id.toString() !== userId.toString()
        );

        if (room.members.length === 0) {
            await room.deleteOne();
            return res.status(200).json({
                message: "You left. Room deleted because no members remaining."
            });
        }

        const wasAdmin = room.admin.some(id => id.toString() === userId.toString());

        if (wasAdmin) {
            room.admin = room.admin.filter(
                id => id.toString() !== userId.toString()
            );

            if (room.admin.length === 0) {
                transferred = true;
                newAdminId = room.members[0]; 
                room.admin.push(newAdminId);
            }
        }

        await room.save();

        return res.status(200).json({ message: transferred? "You left the room. Admin transferred.": "Left room successfully.",
            newAdminId
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const kickMember = async (req, res) => {
    try {
        const userId = req.user._id;
        const roomId = req.params.id;
        const memberId = req.body;

        const room = await Room.findById(roomId);
        if(!room) return res.status(400).json({ message: "Error, cannot find the room. "});

        const wasAdmin = room.admin.some(id => id.toString() === userId.toString());

        if(!wasAdmin) return res.status(400).json({ message: "This activity is not authorized for this role. "});

        room.members = room.members.filter(member => member.toString() !== memberId.toString());
        room.admin = room.admin.filter(id => id.toString() !== memberId.toString());

        await room.save();

        return res.status(200).json({ message: "Member successfully kicked out. "});
    } catch (error) {
        return res.status(500).json({ message: error.message});
    }
};


module.exports = {
    createRoom,
    getAllRoom,
    getRoomById,
    joinRoom,
    joinByToken,
    changeAdmin,
    leaveRoom,
    kickMember
};
