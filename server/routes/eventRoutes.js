const express = require("express");
const { logEvent } = require("../controllers/eventController");
const router = express.Router();

router.post("/", express.text(), logEvent);

module.exports = router;
