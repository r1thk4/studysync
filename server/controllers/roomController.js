const Room = require("../models/Room");
const RoomMember = require("../models/RoomMember");
const { formatParticipant } = require("../utils/participantUtils")
const crypto = require("crypto");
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
  };

  if (type !== "personal") {
    newRoom.joinCode = await generateUniqueCode();
  }

  if (type === "private") {
    if (!password) {
      return res.status(400).json({ message: "Password required" });
    }

    newRoom.roomPassword = await bcrypt.hash(password, 10);
  }

  const room = await Room.create(newRoom);

  await RoomMember.create({
    roomId: room._id,
    userId: req.user._id,
    role: "admin",
  });

  const joinLink = room.joinCode
    ? `${process.env.FRONTEND_URL}/join/${room.joinCode}`
    : null;

  return res.status(201).json({
    room: room,
    joinCode: room.joinCode || null,
    joinLink,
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
    if (!room) return res.status(404).json({ message: "Room not found" });
    
    if (room.type === "personal") {
      if (room.createdBy.toString() !== userId.toString()) {
        return res.status(403).json({ message: "Access denied" });
      }
    }

    // Populate full user data
    const members = await RoomMember.find({ roomId: room._id })
      .populate('userId', 'username Fname Lname email');

    return res.status(200).json({
      room,
      members: members.map((m) => 
        formatParticipant({
          user: m.userId,
          role: m.role,
        })
      ),
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const joinRoom = async (req, res) => {
  const { roomId, password, joinCode } = req.body || {};
  const code = joinCode || req.params.code;
  const userId = req.user._id;

  try {
    let room;

    if (roomId) room = await Room.findById(roomId);
    else if (code) {
      room = await Room.findOne({ joinCode: code });
    } else {
      return res.status(400).json({ message: "Room identifier required" });
    }

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (room.type === "personal") {
      return res.status(403).json({
        message: "Cannot join a personal room",
      });
    }

    const alreadyMember = await RoomMember.findOne({
      roomId: room._id,
      userId,
    });

    if (alreadyMember) {
      return res.status(400).json({
        message: "Already a member",
      });
    }

    if (room.type === "private") {
      if (!password) {
        return res.status(400).json({ message: "Password required" });
      }

      const valid = await bcrypt.compare(password, room.roomPassword);

      if (!valid) {
        return res.status(403).json({ message: "Incorrect password" });
      }
    }

    await RoomMember.create({
      roomId: room._id,
      userId,
      role: "member",
    });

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
    if (!room) return res.status(404).json({ message: "Room not found" });

    const requesterIsAdmin = await RoomMember.findOne({
      roomId,
      userId: req.user._id,
      role: "admin",
    });

    if (!requesterIsAdmin)
      return res.status(403).json({ message: "Only admins can add admins" });

    if (newAdminId.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: "You are already an admin",
      });
    }

    const isMember = await RoomMember.findOne({
      roomId,
      userId: newAdminId,
    });

    if (!isMember)
      return res.status(400).json({ message: "User must be a member" });

    const alreadyAdmin = await RoomMember.findOne({
      roomId,
      userId: newAdminId,
      role: "admin",
    });

    if (alreadyAdmin)
      return res.status(400).json({ message: "User already admin" });

    await RoomMember.updateOne(
      { roomId, userId: newAdminId },
      { role: "admin" },
    );

    return res.status(200).json({ message: "Admin added", newAdminId });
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
    if (!room) return res.status(404).json({ message: "Room not found" });

    const membership = await RoomMember.findOne({
      roomId,
      userId,
    });

    if (!membership) {
      return res.status(400).json({
        message: "User is not a member of this room.",
      });
    }

    const wasAdmin = membership.role === "admin";

    await RoomMember.deleteOne({
      roomId,
      userId,
    });

    const memberCount = await RoomMember.countDocuments({ roomId });

    if (memberCount === 0) {
      await Room.deleteOne({ _id: roomId });
      return res.status(200).json({
        message: "You left. Room deleted because no members remaining. ",
      });
    }

    if (wasAdmin) {
      const remainingAdmins = await RoomMember.countDocuments({
        roomId,
        role: "admin",
      });

      if (remainingAdmins === 0) {
        transferred = true;

        const newAdmin = await RoomMember.findOne({ roomId }).sort({ joinedAt: 1});

        await RoomMember.updateOne({ _id: newAdmin._id }, { role: "admin" });

        newAdminId = newAdmin.userId;
      }
    }

    return res.status(200).json({
      message: transferred
        ? "You left the room. Admin transferred."
        : "Left room successfully",
      newAdminId,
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
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    const admin = await RoomMember.findOne({
      roomId,
      userId,
      role: "admin",
    });

    if (!admin) {
      return res.status(403).json({
        message: "Only admins can kick members",
      });
    }

    if (memberId.toString() === userId.toString()) {
      return res.status(400).json({
        message: "Admin cannot kick themselves",
      });
    }

    const member = await RoomMember.findOne({
      roomId,
      userId: memberId,
    });

    if (!member) {
      return res.status(404).json({
        message: "User is not a member of this room",
      });
    }

    if (member.role === "admin") {

      const adminCount = await RoomMember.countDocuments({
        roomId,
        role: "admin"
      });

      if (adminCount === 1) {
        return res.status(400).json({
          message: "Cannot remove the last admin"
        });
      }
    }

    await RoomMember.deleteOne({
      roomId,
      userId: memberId,
    });

    return res.status(200).json({
      message: "Member successfully kicked out",
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRoom,
  getAllRoom,
  getRoomById,
  joinRoom,
  changeAdmin,
  leaveRoom,
  kickMember,
};
