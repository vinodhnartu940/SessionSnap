const Session = require("../models/Session");

exports.startSession = async (req, res) => {
  try {
    const body = JSON.parse(req.body);

    const {
      siteId,
      visitorId,
      sessionId,
      url,
      userAgent,
      referrer,
      device,
      os,
      browser,
      country,
    } = body;

    await Session.create({
      siteId,
      visitorId,
      sessionId,
      url,
      userAgent,
      referrer,
      device,
      os,
      browser,
      country,
    });

    res.sendStatus(200);
  } catch (err) {
    console.error("Session start failed:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
