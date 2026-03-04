const express = require("express");
const router = express.Router();
const protectRoute = require("../middleware/authMiddleware");

const {
  createRoom,
  getAllRoom,
  getRoomById,
  joinRoom,
  changeAdmin,
  leaveRoom,
  kickMember
} = require("../controllers/roomController");

/*
  CREATE ROOM
*/
router.post("/rooms", protectRoute, createRoom);

/*
  GET ROOMS
*/
router.get("/rooms", protectRoute, getAllRoom);
router.get("/rooms/:id", protectRoute, getRoomById);

/*
  JOIN ROOM
  Handles:
  - Join by roomId (button click)
  - Join by joinCode
  - Password for private
*/
router.post("/rooms/join", protectRoute, joinRoom);
router.post("/rooms/join/:code", protectRoute, joinRoom)

/*
  ADMIN ACTIONS
*/
router.put("/rooms/:id/admin", protectRoute, changeAdmin);
router.put("/rooms/:id/kick", protectRoute, kickMember);

/*
  LEAVE ROOM
*/
router.post("/rooms/:id/leave", protectRoute, leaveRoom);

module.exports = router;