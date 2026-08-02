const express = require('express');
const router = express.Router();
const { protectRoute } = require('../middleware/authMiddleware');
const {
  createRoom,
  getAllRoom,
  getRoomById,
  getRoomByCode,
  joinRoom,
  changeAdmin,
  leaveRoom,
  kickMember
} = require('../controllers/roomController');

router.post('/', protectRoute, createRoom);
router.get('/', getAllRoom);
/* router.get('/byCode/:code', getRoomByCode);  */ // ← Get room by join code
router.get('/:id', protectRoute, getRoomById);
router.post('/join', protectRoute, joinRoom);  // ← Join room (POST with body)
router.put('/:id/admin', protectRoute, changeAdmin);
router.delete('/:id/leave', protectRoute, leaveRoom);
router.post('/:id/kick', protectRoute, kickMember);

module.exports = router;