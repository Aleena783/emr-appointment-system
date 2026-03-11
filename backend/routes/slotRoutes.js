const express = require("express");
const router = express.Router();

const slotController = require("../controllers/slotController");

const authMiddleware = require("../middleware/authMiddleware");

router.get(
"/",
authMiddleware,
slotController.getSlots
);

module.exports = router;