//electionController.js

const jwt = require('jsonwebtoken');
const db = require("../config/db"); // Assuming your DB configuration is in config/db.js
// Get all candidates
const getAllCandidates = (req, res) => {
  const sql = `SELECT 
      c.candidate_id, 
      CONCAT('uploads/', c.profile_picture) AS profile_picture,
      c.total_votes, 
      r.full_name, 
      r.apartment_no, 
      r.email 
    FROM candidate c 
    JOIN Resident r 
    ON c.resident_id = r.resident_id`;
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(200).json(results);
  });
};

// Check if the user has already voted
const checkVoteStatus = (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  console.log('Token:', token); 
  if (!token) return res.status(401).json({ message: "Token is missing" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const resident_id = decoded.id; 

    const sql = 'SELECT * FROM Vote WHERE resident_id = ?';
    db.query(sql, [resident_id], (err, results) => {
      if (err) return res.status(400).json({ error: err });
      if (results.length > 0) {
        return res.status(200).json({ hasVoted: true });
      }
      return res.status(200).json({ hasVoted: false });
    });
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

// Handle voting
const addVote = (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token is missing" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const resident_id = decoded.id; // Get resident_id from the token

    const checkVoteSql = 'SELECT * FROM Vote WHERE resident_id = ?';
    db.query(checkVoteSql, [resident_id], (err, results) => {
      if (err) return res.status(400).json({ error: err });
      if (results.length > 0) {
        return res.status(400).json({ message: "You have already voted!" });
      }

      // If resident hasn't voted, insert the vote
     

      const sql = 'INSERT INTO Vote (resident_id, candidate_id, vote_status, vote_date) VALUES (?, ?, ?, NOW())';
      db.query(sql, [decoded.id, req.body.candidate_id, 'Voted'], (err) => {
        if (err) return res.status(400).json({ error: err });
        
        // Trigger will automatically update the total_count in candidates table
        res.status(200).json({ message: 'Vote casted successfully' });
      });
    });
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
// Fetch the candidate with the highest votes
const getWinner = (req, res) => {
  const sql = `
    SELECT 
      c.candidate_id, 
      CONCAT('uploads/', c.profile_picture) AS profile_picture, 
      c.total_votes, 
      r.full_name, 
      r.apartment_no 
    FROM Candidate c 
    JOIN Resident r ON c.resident_id = r.resident_id 
    ORDER BY c.total_votes DESC 
    LIMIT 1
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: "Error fetching winner" });
    if (results.length === 0) {
      return res.status(404).json({ message: "No candidates found" });
    }
    res.status(200).json(results[0]);
  });
};
module.exports = { getAllCandidates, addVote, checkVoteStatus, getWinner };