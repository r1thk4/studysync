const mongoose = require('mongoose');

const sessionSchema = mongoose.Schema(
  {
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    duration: {
      type: Number, // store in minutes
      required: true
    },
    completed: {
      type: Boolean,
      default: false
    },
    startedAt: {
      type: Date,
      required: true
    },
    endedAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Session', sessionSchema);