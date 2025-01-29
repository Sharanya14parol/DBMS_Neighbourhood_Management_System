// const db = require('../config/db');
// const moment = require('moment'); // Install moment.js for date and time conversion

// // Add a new event
// const addEvent = (req, res) => {
//   const { event_title, event_date, event_time, location, description } = req.body;

//   // Ensure all fields are provided
//   if (!event_title || !event_date || !event_time || !location || !description) {
//     return res.status(400).json({ error: "All fields are required." });
//   }

//   // Convert DD-MM-YYYY to YYYY-MM-DD
//   const formattedDate = moment(event_date, 'DD-MM-YYYY').format('YYYY-MM-DD');

//   // Convert HH:MM AM/PM to HH:MM:SS
//   const formattedTime = moment(event_time, 'hh:mm A').format('HH:mm:ss');

//   const sql = 'INSERT INTO Event (event_title, event_date, event_time, location, description) VALUES (?, ?, ?, ?, ?)';
//   db.query(sql, [event_title, formattedDate, formattedTime, location, description], (err) => {
//     if (err) {
//       console.error('SQL Error:', err);
//       return res.status(500).json({ error: 'Failed to add event. Please try again.' });
//     }
//     res.status(201).json({ message: 'Event added successfully' });
//   });
// };

// // Get all events
// const getAllEvents = (req, res) => {
//   const sql = 'SELECT * FROM Event ORDER BY event_date ASC';
//   db.query(sql, (err, results) => {
//     if (err) {
//       console.error('SQL Error:', err);
//       return res.status(500).json({ error: 'Failed to retrieve events.' });
//     }
//     res.status(200).json(results);
//   });
// };

// module.exports = { addEvent, getAllEvents };
const db = require('../config/db');
const moment = require('moment'); // Install moment.js for date and time conversion

// Add a new event
const addEvent = (req, res) => {
  const { event_title, event_date, event_time, location, description, additional_details } = req.body;

  // Ensure all fields are provided
  if (!event_title || !event_date || !event_time || !location || !description || !additional_details) {
    return res.status(400).json({ error: "All fields are required." });
  }

  // Convert DD-MM-YYYY to YYYY-MM-DD
  const formattedDate = moment(event_date, 'DD-MM-YYYY').format('YYYY-MM-DD');

  // Convert HH:MM AM/PM to HH:MM:SS
  const formattedTime = moment(event_time, 'hh:mm A').format('HH:mm:ss');

  const sql = 'INSERT INTO Event (event_title, event_date, event_time, location, description, additional_details) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [event_title, formattedDate, formattedTime, location, description, additional_details], (err) => {
    if (err) {
      console.error('SQL Error:', err);
      return res.status(500).json({ error: 'Failed to add event. Please try again.' });
    }
    res.status(201).json({ message: 'Event added successfully' });
  });
};

// Get all events
const getAllEvents = (req, res) => {
  const sql = 'SELECT * FROM Event ORDER BY event_date ASC';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('SQL Error:', err);
      return res.status(500).json({ error: 'Failed to retrieve events.' });
    }
    res.status(200).json(results);
  });
};

module.exports = { addEvent, getAllEvents };
