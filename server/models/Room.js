const mongoose = require("mongoose");

const roomSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please give a name"],
    },
    topic: {
      type: String,
      default: "",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["public", "private", "personal"],
      default: "public",
      required: true,
    },
    admin: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],
    members: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        joinedAt: {
          type: Date,
          default: Date.now,
        },
        role: {
          type: String,
          enum: ["member", "admin"],
          default: "member",
        },
      },
    ],
    inviteToken: {
      type: String,
      default: null,
    },
    token: {
      type: String,
      unique: true,
      required: false,
      sparse: true,
    },
    activeUsers: [
      {
        type: String, // handled by socket.io, usually socket.id
      },
    ],
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Room", roomSchema);
x;
