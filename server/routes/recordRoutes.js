const express = require("express");
const router = express.Router();
// const Session = require("../models/Session");
// const Website = require("../models/Website");
// const authMiddleware = require("../middleware/auth");

const {
  saveRecord,
  getFlattenedEvents,
  getEvents,
} = require("../controllers/RecordController");
const authMiddleware = require("../middleware/auth");

// // POST: Save session
// router.post("/", async (req, res) => {
//   const { title, siteId, events } = req.body;
//   const session = new Session({ title, siteId, events });
//   await session.save();
//   res.json({ message: "Session saved", session });
// });

// // GET: List all sessions (for admin or general listing)
// router.get("/", async (req, res) => {
//   const sessions = await Session.find().sort({ createdAt: -1 });
//   res.json(sessions);
// });

// // NEW: GET sessions for logged-in user’s websites
// router.get("/my-sessions", authMiddleware, async (req, res) => {
//   try {
//     const userId = req.user._id;
//     const websites = await Website.find({ userId }).select("siteId");
//     if (!websites.length) return res.json([]);

//     const siteIds = websites.map((w) => w.siteId);
//     const sessions = await Session.find({ siteId: { $in: siteIds } }).sort({
//       createdAt: -1,
//     });

//     res.json(sessions);
//   } catch (error) {
//     console.error("Error fetching user sessions:", error);
//     res.status(500).json({ message: "Failed to fetch sessions" });
//   }
// });
// // GET: Single session by ID
// router.get("/:id", async (req, res) => {
//   const session = await Session.findById(req.params.id);
//   res.json(session);
// });

// // DELETE session by ID
// router.delete("/:id", async (req, res) => {
//   const session = await Session.findById(req.params.id);
//   if (!session) {
//     return res.status(404).json({ message: "Session not found" });
//   }
//   try {
//     await session.deleteOne();
//     res.json({ message: "Session deleted successfully" });
//   } catch (err) {
//     console.error("Failed to remove session:", err);
//     res.status(500).json({ message: "Failed to delete session" });
//   }
// });

// module.exports = router;

router.post("/", express.text({ limit: "1mb" }), saveRecord);
router.get("/getRecords", authMiddleware, getFlattenedEvents);
router.get("/:sessionId", getEvents);
module.exports = router;
