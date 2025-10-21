// const mongoose = require("mongoose");

// const websiteSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     domain: { type: String, required: true },
//     siteId: { type: String, required: true, unique: true },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Website", websiteSchema);

const mongoose = require("mongoose");

const websiteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: { type: String, required: true },
    url: { type: String, required: true },
    industry: { type: String, required: true },
    siteId: { type: Number, required: true, unique: true },
    installationStatus: { type: Boolean, default: 0 },
    planType: { type: String, default: "Free" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Website", websiteSchema);
