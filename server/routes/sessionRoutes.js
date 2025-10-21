const express = require("express");
const { startSession } = require("../controllers/SessionController");
const router = express.Router();

router.post("/start", express.text(), startSession);
module.exports = router;
