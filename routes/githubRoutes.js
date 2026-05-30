const express = require("express");
const router = express.Router();

const {
  analyzeProfile,
  getAllProfiles,
  getSingleProfile
} = require("../controllers/githubController");

// Analyze GitHub Profile
router.post("/analyze/:username", analyzeProfile);

// Get all profiles
router.get("/profiles", getAllProfiles);

// Get single profile
router.get("/profiles/:username", getSingleProfile);

module.exports = router;