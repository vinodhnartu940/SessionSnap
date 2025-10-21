const { v4: uuidv4 } = require("uuid");

function generateSiteId() {
  return uuidv4();
}

module.exports = generateSiteId;
