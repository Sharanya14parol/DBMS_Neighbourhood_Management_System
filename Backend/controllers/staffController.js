//staffController.js
const db = require('../config/db');

// Add a new staff member
const addStaff = (req, res) => {
  const { full_name, role, contact_no, email, shift_timing } = req.body;

  const sql = 'INSERT INTO Staff (full_name, role, contact_no, email, shift_timing) VALUES (?, ?, ?, ?, ?)';

  db.query(sql, [full_name, role, contact_no, email, shift_timing], (err, results) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    res.status(201).json({ message: 'Staff added successfully', staff_id: results.insertId });
  });
};

const getAllStaff = (req, res) => {
  const query = "SELECT * FROM Staff";
  
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching staff details', error: err });
    }
    res.json(results); // Send the staff data to the frontend
  });
};

module.exports = { addStaff,getAllStaff};
