const crypto = require("crypto");

function generateDeviceHash(userAgent, ip) {
  return crypto
    .createHash("sha256")
    .update(userAgent + ip)
    .digest("hex");
}

module.exports = { generateDeviceHash };
