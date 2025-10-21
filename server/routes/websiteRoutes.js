const express = require("express");
const router = express.Router();
const websiteController = require("../controllers/websiteController");
const authMiddleware = require("../middleware/auth");

router.get("/:siteId/code", authMiddleware, websiteController.getSnippet);
router.get("/getdomains", authMiddleware, websiteController.getDomains);
router.post("/validate-domain", websiteController.validateDomain);
router.post("/addSite", authMiddleware, websiteController.addSite);

module.exports = router;
