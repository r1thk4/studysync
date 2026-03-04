const Room = require('../models/Room');
const crypto = require('crypto');
const bcrypt = require("bcrypt");

const generateUniqueCode = async () => {
  let code;
  let exists;

  do {
    code = crypto.randomBytes(3).toString("hex");
    exists = await Room.findOne({ joinCode: code });
  } while (exists);

  return code;
};

const createRoom = async (req, res) => {
    const { name, topic, type, password } = req.body;

    if (!name || !type) {
        return res.status(400).json({ message: "Missing required fields" });
    }

    const newRoom = {
        name,
        topic: topic || "",
        createdBy: req.user._id,
        type: type,
        admin: [req.user._id],
        members: [
            {
                user: req.user._id,
                role: "admin",
            }
        ]
    };

    if(type !== "personal") {
        newRoom.joinCode = await generateUniqueCode();
    }

    if(type === "private") {
        if(!password) {
            return res.status(400).json({ message: "Password required"})
        }

        newRoom.roomPassword = await bcrypt.hash(password, 10)
    }

    const room = await Room.create(newRoom);

    const joinLink = room.joinCode ? `${process.env.FRONTEND_URL}/join/${room.joinCode}` : null

    return res.status(201).json({
        room: room,
        joinCode: room.joinCode || null ,
        joinLink
    });
};

const getAllRoom = async (req, res) => {
    try {
        const rooms = await Room.find().select("-roomPassword");
        return res.status(200).json(rooms);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getRoomById = async (req, res) => {
    const userId = req.user._id;
    try {
        const room = await Room.findById(req.params.id).select("-roomPassword");
        if (!room)
            return res.status(404).json({ message: "Room not found" });
        if(room.type === "personal") {
            if(room.createdBy.toString() !== userId.toString()) {
                return res.status(403).json({ message: "Access denied" });
            }
        }
        return res.status(200).json(room);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const joinRoom = async (req, res) => {
  const { roomId, password } = req.body; 
  const code = req.body.code || req.params.code;
  const userId = req.user._id;

  try {
    let room;
    
    if(roomId)
        room = await Room.findById(roomId);
    else if(code) {
        room = await Room.findOne({ joinCode: code});
    } else {
        return res.status(400).json({message: "Room identifier required" });
    }

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (room.type === "personal") {
      return res.status(403).json({
        message: "Cannot join a personal room",
      });
    }

    const alreadyMember = room.members.some(
      m => m.user.toString() === userId.toString()
    );

    if (alreadyMember) {
      return res.status(400).json({
        message: "Already a member",
      });
    }

    if(room.type === "private") {
        if(!password) {
            return res.status(400).json({message: "Password required" });
        }

        const valid = await bcrypt.compare(password, room.roomPassword);

        if(!valid) {
            return res.status(403).json({ message: "Incorrect password" });
        }
    }

    room.members.push({
      user: userId,
      role: "member",
    });

    await room.save();

    const roomData = room.toObject();
    delete roomData.roomPassword;

    return res.status(200).json({
      message: "Joined successfully",
      room: roomData,
    });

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
            m => m.user.toString() === newAdminId.toString()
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
            m => m.user.toString() !== userId.toString()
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
                newAdminId = room.members[0].user; 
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
        const { memberId } = req.body;

        const room = await Room.findById(roomId);
        if(!room) return res.status(400).json({ message: "Error, cannot find the room. "});

        const wasAdmin = room.admin.some(id => id.toString() === userId.toString());

        if(!wasAdmin) return res.status(400).json({ message: "This activity is not authorized for this role. "});

        if(memberId.toString() === userId.toString()) {
            return res.status(400).json({ message: "Admin cannot kick themselves "})
        }

        room.members = room.members.filter(member => member.user.toString() !== memberId.toString());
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
    changeAdmin,
    leaveRoom,
    kickMember
};
