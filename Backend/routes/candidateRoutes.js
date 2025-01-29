const express = require('express');
const router = express.Router();
const { addCandidate, getAllCandidates } = require('../controllers/candidateController');

// Route to add a new candidate
router.post('/add', addCandidate);

// Route to get all candidates
router.get('/all', getAllCandidates);

module.exports = router;
