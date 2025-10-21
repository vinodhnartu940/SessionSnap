// const mongoose = require("mongoose");

// const recordSchema = new mongoose.Schema(
//   {
//     siteId: { type: String, required: true },
//     visitorId: { type: String, required: true }, // New field to track site/user
//     sessionId: { type: String, required: true },
//     title: { type: String, default: "Untitled Session" },
//     events: { type: Array, required: true },
//   },
//   { timestamps: true } // createdAt and updatedAt auto-managed
// );

// module.exports = mongoose.model("Record", recordSchema);

const mongoose = require("mongoose");

const chunkSchema = new mongoose.Schema({
  timestamp: Number, // When the chunk was recorded
  size: Number, // (optional) Size of the payload in KB
  chunk: { type: Array }, // Actual rrweb events array
});

const recordSchema = new mongoose.Schema(
  {
    siteId: String,
    visitorId: String,
    sessionId: { type: String, unique: true },
    title: { type: String, default: "Untitled Session" },
    events: [chunkSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Record", recordSchema);

// const mongoose = require("mongoose");

// const chunkSchema = new mongoose.Schema({
//   timestamp: { type: Number, required: true },
//   events: { type: Array, required: true },
// });

// const recordSchema = new mongoose.Schema(
//   {
//     siteId: { type: String, required: true },
//     visitorId: { type: String, required: true },
//     sessionId: { type: String, required: true },
//     title: { type: String, default: "Untitled Session" },
//     chunks: [chunkSchema],
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Record", recordSchema);
