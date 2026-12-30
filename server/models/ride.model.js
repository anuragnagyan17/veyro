const mongoose = require("mongoose");

const RideSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  captain: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Captain",
  },
  pickup: {
    type: String,
    required: true,
  },
  destination: {
    type: String,
    required: true,
  },
  fare: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "accepted", "ongoing", "cancelled", "completed"],
    default: "pending",
  },
  duration: {
    type: Number,
    default: 0,
  }, // in seconds
  //   createdAt: {
  //     type: Date,
  //     default: Date.now,
  //   },
  //   updatedAt: {
  //     type: Date,
  //     default: Date.now,
  //   },
  distance: {
    type: Number,
    required: true,
  }, // in meters
  pymentID: {
    type: String,
  },
  orderID: {
    type: String,
  },
  signature: {
    type: String,
  },
  otp: {
    type: String,
    select: false,
    required: true,
  },
});

module.exports = mongoose.model("ride", RideSchema);
