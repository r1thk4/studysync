const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { protectRoute } = require('../middleware/authMiddleware');

// Get chat history for a room
router.get('/:roomId', protectRoute, async (req, res) => {
  try {
    const { roomId } = req.params;
    const messages = await Message.find({ roomId })
      .populate('userId', 'username Fname Lname')
      .sort({ createdAt: 1 })
      .limit(50);

    return res.status(200).json(messages);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;