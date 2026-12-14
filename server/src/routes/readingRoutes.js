
const express = require("express");

const router = express.Router();

// Import authentication middleware
const authMiddleware = require("../middleware/authMiddleware");

// Import reading controller functions
const {
    addReading,
    getReadings,
    getReadingById,
    updateReading,
    deleteReading
} = require("../controllers/readingController");
// ADD new glucose reading
router.post("/", authMiddleware, addReading);

// GET all glucose readings
router.get("/", authMiddleware, getReadings);
router.get("/:id", authMiddleware, getReadingById);
router.put("/:id", authMiddleware, updateReading);
router.delete("/:id", authMiddleware, deleteReading);
module.exports = router;
