const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema(
  {
    siteId: String,
    visitorId: String,
    sessionId: String,
    url: String,
    userAgent: String,
    referrer: String,
    device: String,
    os: String,
    browser: String,
    country: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Session", sessionSchema);
