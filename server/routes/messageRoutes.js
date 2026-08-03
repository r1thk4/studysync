const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { protectRoute } = require('../middleware/authMiddleware');

// Get chat history for a room
router.get('/:roomId', protectRoute, async (req, res) => {
  try {
    const { roomId } = req.params;
    const messages = await Message.find({ roomId })
      .sort({ createdAt: 1 })
      .exec();

    return res.status(200).json({ success: true, messages: messages, count: messages.length });
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching9 messages",
      error: error.message
    });
  }
});

module.exports = router;