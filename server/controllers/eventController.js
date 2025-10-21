const Event = require("../models/Event");

exports.logEvent = async (req, res) => {
  try {
    const body = JSON.parse(req.body);
    await Event.create(body);
    res.sendStatus(200);
  } catch (err) {
    console.error("Error logging event:", err);
    res.status(500).json({ message: "Failed to log event" });
  }
};
