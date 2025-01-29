const db = require('../config/db');

// Add a new announcement
const addAnnouncement = (req, res) => {
  const { title, content } = req.body;
  const sql = 'INSERT INTO Announcement (title, content, date_posted) VALUES (?, ?, NOW())';
  db.query(sql, [title, content], (err) => {
    if (err) return res.status(400).json({ error: err });
    res.status(201).json({ message: 'Announcement added successfully' });
  });
};

// Get all announcements
const getAllAnnouncements = (req, res) => {
  const sql = 'SELECT title, content, date_posted FROM Announcement ORDER BY date_posted DESC';
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching announcements:", err); // Log error
      return res.status(500).json({ error: "Failed to fetch announcements." });
    }
    res.status(200).json(results);
  });
};


module.exports = { addAnnouncement, getAllAnnouncements };
