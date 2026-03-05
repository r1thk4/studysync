const mongoose = require("mongoose");

const roomMemberSchema = mongoose.Schema({
    roomId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Room",
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    role: {
        type: String,
        enum: ["member", "admin"],
        default: "member"
    },
    joinedAt: {
        type: Date,
        default: Date.now
    }

});

roomMemberSchema.index({ roomId: 1 });
roomMemberSchema.index({ userId: 1 });
roomMemberSchema.index({ roomId: 1, userId: 1 }, { unique: true });

module.exports = mongoose.model("RoomMember", roomMemberSchema);