const RoomMember = require("../models/RoomMember");
const Message = require("../models/Message");

const activeRooms = {}; // Track active participants

const setupRoomEvents = (io) => {
  io.on("connection", (socket) => {
    // User joins a room
    socket.on("join-room", async (data) => {
      try {
        const { roomId, userId, userName } = data;
        socket.join(roomId);

        if (!activeRooms[roomId]) {
          activeRooms[roomId] = [];
        }

        // Add user to active participants
        activeRooms[roomId].push({
          userId,
          userName,
          socketId: socket.id,
        });

        const userExists = activeRooms[roomId].some(p => p.userId === userId);

        if(!userExists) {
          activeRooms[roomId].push({
            userId,
            userName,
            socketId: socket.id,
          })
        }

        // Broadcast to all users in room
        io.to(roomId).emit("user-joined", {
          userId,
          userName,
          participants: activeRooms[roomId],
        });

      } catch (error) {
        console.error("Error in join-room:", error);
      }
    });

    // Send message
    socket.on("send-message", async (data) => {
      try {
        const { roomId, userId, userName } = data;

        // Save to database
        const message = await Message.create({
          content: data.content,
          mode: data.mode,
          roomId: roomId,
          userId: userId,
          userName: userName,
        });

        io.to(roomId).emit("new-message", {
          userId: message.userId,
          userName: message.userName,
          content: message.content,
          mode: message.mode,
          timestamp: message.createdAt,
        });
      } catch (error) {
        console.error("Error in send-message:", error);
      }
    });

    // User leaves room
    socket.on("leave-room", async (data) => {
      try {
        const { roomId, userId, userName } = data;
        socket.leave(roomId);

        if (activeRooms[roomId]) {
          activeRooms[roomId] = activeRooms[roomId].filter(
            (p) => p.socketId !== socket.id,
          );
        }

        io.to(roomId).emit("user-left", {
          userId,
          userName,
          participants: activeRooms[roomId] || [],
        });

      } catch (error) {
        console.error("Error in leave-room:", error);
      }
    });

    // User disconnects
    socket.on("disconnect", () => {
      // Clean up from all rooms
      Object.keys(activeRooms).forEach((roomId) => {
        activeRooms[roomId] = activeRooms[roomId].filter(
          (p) => p.socketId !== socket.id,
        );
      });
    });
  });
};

module.exports = { setupRoomEvents, activeRooms };
