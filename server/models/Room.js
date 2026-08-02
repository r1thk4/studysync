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
    joinCode: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },
    roomPassword: {
      type: String,
      default: null
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Room", roomSchema);
