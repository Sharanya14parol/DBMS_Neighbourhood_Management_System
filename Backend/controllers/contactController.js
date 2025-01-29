const db = require('../config/db');

// Add a new contact entry
const addContact = (req, res) => {
  const { name, email, contactNumber, subject, message } = req.body;

  // Validate input
  if (!name || !email || !contactNumber || !subject || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // Check if the resident exists in the Resident table
  const checkResidentQuery = `
    SELECT resident_id 
    FROM Resident 
    WHERE full_name = ? AND email = ? AND phone_no = ?
  `;

  db.query(checkResidentQuery, [name, email, contactNumber], (err, results) => {
    if (err) {
      console.error("Error checking resident:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "Resident not found. Please ensure your details are correct." });
    }

    const resident_id = results[0].resident_id;

    // Insert the contact entry into the Contact table
    const insertContactQuery = `
      INSERT INTO Contact (resident_id, subject, message)
      VALUES (?, ?, ?)
    `;
    db.query(insertContactQuery, [resident_id, subject, message], (err, result) => {
      if (err) {
        console.error("Error adding contact:", err);
        return res.status(500).json({ error: "Error saving contact form. Please try again later." });
      }
      res.status(201).json({ message: "Contact form submitted successfully." });
    });
  });
};

// Get all contact entries
const getAllContacts = (req, res) => {
  const query = `
    SELECT c.contact_id, r.full_name AS name, r.email, r.phone_no AS contactNumber, 
           c.subject, c.message, c.date_sent
    FROM Contact c
    JOIN Resident r ON c.resident_id = r.resident_id
    ORDER BY c.date_sent DESC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching contacts:", err);
      return res.status(500).json({ error: "Error fetching contact data." });
    }
    res.status(200).json(results);
  });
};

module.exports = { addContact, getAllContacts };
