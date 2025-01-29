//electionRoutes.js
// electionRoutes.js
const express = require('express');
const router = express.Router();
const electionController = require('../controllers/electionController');

// Route to get all candidates
router.get('/candidates', electionController.getAllCandidates);

// Route to check if the user has already voted
router.get('/vote-status', electionController.checkVoteStatus);

// Route to handle vote submission
router.post('/vote', electionController.addVote);
router.get('/winner', electionController.getWinner);
module.exports = router;
