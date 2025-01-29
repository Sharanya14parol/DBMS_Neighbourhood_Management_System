const db = require("../models/Candidate");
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

// Add a new candidate
const addCandidate = (req, res) => {
  // Middleware for handling file uploads
  upload.single("profile_picture")(req, res, (err) => {
    if (err) {
      return res.status(500).json({ error: "Error uploading file" });
    }

    const { full_name, apartment_no, email, phone_no } = req.body;
    const profile_picture = req.file?.filename; // Uploaded file name

    if (!full_name || !apartment_no || !email || !phone_no || !profile_picture) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Check if the resident already exists in the Resident table
    const checkResidentQuery = `
      SELECT * FROM Resident WHERE full_name = ? AND apartment_no = ? AND email = ? AND phone_no = ?
    `;
    db.query(
      checkResidentQuery,
      [full_name, apartment_no, email, phone_no],
      (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) {
          return res.status(404).json({ error: "Resident not found" });
        }

        const resident_id = results[0].resident_id;

        // Insert the candidate into the Candidate table
        const addCandidateQuery = `
          INSERT INTO Candidate (resident_id, profile_picture)
          VALUES (?, ?)
        `;
        db.query(addCandidateQuery, [resident_id, profile_picture], (err) => {
          if (err) {
            if (err.code === "ER_DUP_ENTRY") {
              return res
                .status(409)
                .json({ error: "This resident is already a candidate" });
            }
            return res.status(500).json({ error: "Error adding candidate" });
          }
          res.status(201).json({ message: "Candidate added successfully" });
        });
      }
    );
  });
};

// Get all candidates
const getAllCandidates = (req, res) => {
  const query = `
    SELECT c.candidate_id, c.profile_picture, c.total_votes, r.full_name, r.apartment_no
    FROM Candidate c
    JOIN Resident r ON c.resident_id = r.resident_id
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: "Error fetching candidates" });
    res.status(200).json(results);
  });
};

module.exports = { addCandidate, getAllCandidates };
