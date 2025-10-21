const Record = require("../models/Record");
const Website = require("../models/Website");

// exports.saveRecord = async (req, res) => {
//   try {
//     const { siteId, visitorId, sessionId, events } = JSON.parse(req.body);
//     await Record.create({ siteId, visitorId, sessionId, events });
//     res.sendStatus(200);
//   } catch (err) {
//     console.error("Replay save error:", err);
//     res.status(500).json({ message: "Replay saving failed" });
//   }
// };

exports.saveRecord = async (req, res) => {
  try {
    const { siteId, visitorId, sessionId, timestamp, events } = JSON.parse(
      req.body
    );
    const size = new Blob([JSON.stringify(events)]).size / 1024;

    const newChunk = { timestamp, size, chunk: events };

    await Record.findOneAndUpdate(
      { sessionId },
      {
        $setOnInsert: { siteId, visitorId, sessionId },
        $push: { events: newChunk },
      },
      { upsert: true }
    );

    res.sendStatus(200);
  } catch (err) {
    console.error("Recording save failed:", err);
    res.status(500).json({ message: "Recording save failed" });
  }
};

// exports.getEvents = async (req, res) => {
//   try {
//     const { sessionId } = req.params;

//     const record = await Record.findOne({ sessionId });

//     if (!record) {
//       return res.status(404).json({ message: "Session not found" });
//     }

//     res.json({
//       sessionId: record.sessionId,
//       siteId: record.siteId,
//       visitorId: record.visitorId,
//       events: record.events,
//     });
//   } catch (err) {
//     console.error("Error fetching flattened events:", err);
//     res.status(500).json({ message: "Failed to fetch session events" });
//   }
// };

// exports.getEvents = async (req, res) => {
//   try {
//     const { sessionId } = req.params;

//     // Get all records with matching sessionId
//     const records = await Record.find({ sessionId });

//     if (records.length === 0) {
//       return res.status(404).json({ message: "Session not found" });
//     }

//     // Merge all events from all chunks
//     const mergedEvents = records.flatMap((record) => record.events);

//     // Optional: sort by timestamp if needed
//     mergedEvents.sort((a, b) => a.timestamp - b.timestamp);

//     // Use first record to send basic info
//     const base = records[0];

//     res.json({
//       sessionId: base.sessionId,
//       siteId: base.siteId,
//       visitorId: base.visitorId,
//       events: mergedEvents,
//     });
//   } catch (err) {
//     console.error("Error fetching merged events:", err);
//     res.status(500).json({ message: "Failed to fetch session events" });
//   }
// };

exports.getEvents = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const record = await Record.findOne({ sessionId });

    if (!record) return res.status(404).json({ message: "Session not found" });

    const merged = record.events
      .sort((a, b) => a.timestamp - b.timestamp)
      .flatMap((chunk) => chunk.chunk);

    res.json({
      sessionId: record.sessionId,
      siteId: record.siteId,
      visitorId: record.visitorId,
      events: merged,
    });
  } catch (err) {
    console.error("Error fetching session events:", err);
    res.status(500).json({ message: "Failed to fetch session events" });
  }
};

exports.getFlattenedEvents = async (req, res) => {
  try {
    const website = await Website.findOne({ userId: req.user._id });
    if (!website) {
      return res.status(404).json({ message: "Website not found" });
    }

    const records = await Record.find({ siteId: website.siteId });

    if (!records.length) {
      return res.status(404).json({ message: "No sessions found" });
    }

    // Process all records and flatten each record's events
    const sessions = records.map((record) => ({
      sessionId: record.sessionId,
      siteId: record.siteId,
      visitorId: record.visitorId,
    }));

    res.json(sessions);
  } catch (err) {
    console.error("Error fetching flattened events:", err);
    res.status(500).json({ message: "Failed to fetch session events" });
  }
};

// const Record = require("../models/Record");
// const Website = require("../models/Website");
// const mongoose = require("mongoose");

// exports.saveRecord = async (req, res) => {
//   try {
//     const { siteId, visitorId, sessionId, timestamp, events } = JSON.parse(
//       req.body
//     );

//     const chunk = { timestamp, events };

//     // Check if session already exists
//     const existing = await Record.findOne({ siteId, visitorId, sessionId });

//     if (existing) {
//       // Append new chunk to existing session
//       existing.chunks.push(chunk);
//       await existing.save();
//     } else {
//       // Create new session record
//       await Record.create({
//         siteId,
//         visitorId,
//         sessionId,
//         chunks: [chunk],
//       });
//     }

//     res.sendStatus(200);
//   } catch (err) {
//     console.error("Replay save error:", err);
//     res.status(500).json({ message: "Replay saving failed" });
//   }
// };

// // controllers/recordController.js
// exports.getFlattenedEvents = async (req, res) => {
//   try {
//     const website = await Website.findOne({ userId: req.user._id });
//     if (!website) {
//       return res.status(404).json({ message: "Website not found" });
//     }

//     const records = await Record.find({ siteId: website.siteId });

//     if (!records.length) {
//       return res.status(404).json({ message: "No sessions found" });
//     }

//     // Process all records and flatten each record's events
//     const sessions = records.map((record) => ({
//       sessionId: record.sessionId,
//       siteId: record.siteId,
//       visitorId: record.visitorId,
//       events: record.chunks.flatMap((chunk) => chunk.events),
//     }));

//     res.json(sessions);
//   } catch (err) {
//     console.error("Error fetching flattened events:", err);
//     res.status(500).json({ message: "Failed to fetch session events" });
//   }
// };

// exports.getEvents = async (req, res) => {
//   try {
//     const { sessionId } = req.params;

//     const record = await Record.findOne({ sessionId });

//     if (!record) {
//       return res.status(404).json({ message: "Session not found" });
//     }

//     await record.populate("siteId");

//     // ✅ Merge and sort all event chunks
//     const allEvents = record.chunks
//       .flatMap((chunk) => chunk.events)
//       .sort((a, b) => a.timestamp - b.timestamp);

//     // ✅ Sanity check for full snapshot
//     if (!allEvents.length || allEvents[0].type !== 2) {
//       return res.status(400).json({ message: "Missing full snapshot" });
//     }

//     res.json({
//       sessionId: record.sessionId,
//       siteId: record.siteId,
//       visitorId: record.visitorId,
//       events: allEvents,
//     });
//   } catch (err) {
//     console.error("Error fetching flattened events:", err);
//     res.status(500).json({ message: "Failed to fetch session events" });
//   }
// };
