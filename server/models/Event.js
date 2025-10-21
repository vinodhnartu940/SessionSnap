const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    siteId: { type: String, required: true },
    visitorId: { type: String, required: true },
    sessionId: { type: String, required: true },
    type: String,
    path: String,
    tag: String,
    text: String,
    scrollY: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
