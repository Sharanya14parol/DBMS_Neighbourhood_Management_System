// const express = require('express');
// const router = express.Router();
// const { addCandidate, getAllCandidates } = require('../controllers/candidateController');

// // Route to add a new candidate
// router.post('/add', addCandidate);

// // Route to get all candidates
// router.get('/all', getAllCandidates);

// module.exports = router;

const express = require('express');
const router = express.Router();
const { addCandidate, getAllCandidates } = require('../controllers/candidateController');
const multer = require("multer");
const path = require("path");

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Set upload directory
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Append timestamp to filename
  },
});

const upload = multer({ storage });

// Route to add a new candidate with file upload
router.post('/add', upload.single("profile_picture"), addCandidate);

// Route to get all candidates
router.get('/all', getAllCandidates);

module.exports = router;