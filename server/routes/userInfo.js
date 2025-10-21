const express = require("express");
const { getUser } = require("../controllers/userController");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

router.get("/getUserInfo", authMiddleware, getUser);

module.exports = router;
