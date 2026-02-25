const express = require("express");
const router = express.Router();
const protectRoute = require('../middleware/authMiddleware');

const { createRoom, getAllRoom, getRoomById, joinRoom,joinByToken, changeAdmin, leaveRoom, kickMember } = require("../controllers/roomController");

router.post('/room/register', protectRoute, createRoom);
router.get('/rooms', protectRoute, getAllRoom);
router.get('/room/:id', protectRoute, getRoomById);
router.post('/room/join/:id', protectRoute, joinRoom);
router.post('/room/join-by-token', protectRoute, joinByToken);
router.put('/room/:id/admin', protectRoute, changeAdmin);
router.post('room/:id/exit', protectRoute, leaveRoom);
router.put('/room/:id/kick', protectRoute, kickMember);

module.exports = router;