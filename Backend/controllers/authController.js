//authController.js
const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../config/db"); // Assuming your DB configuration is in config/db.js
const jwt = require("jsonwebtoken");
const router = express.Router();
require("dotenv").config();

// Registration route
router.post("/register-resident", (req, res) => {
  const { fullName, flat, email, contactNo, password } = req.body;

  console.log("Received data:", req.body); // Log the received data

  // Hash the password using bcrypt
  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      console.error("Error hashing password:", err.message); // Log error message
      return res.status(500).send("Failed to register resident.");
    }

    // SQL query to insert data into the Resident table
    const sql = `INSERT INTO Resident (full_name, apartment_no, email, phone_no, password) VALUES (?, ?, ?, ?, ?)`;

    // Insert the data into the database, using the hashed password
    db.query(
      sql,
      [fullName, flat, email, contactNo, hashedPassword],
      (err, result) => {
        if (err) {
          console.error("Error inserting data:", err.message); // Log error message
          return res.status(500).send("Failed to register resident.");
        } else {
          console.log("Inserted data successfully:", result); // Log successful insert
          return res.status(201).send("Resident registered successfully.");
        }
      }
    );
  });
});
// Login route
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Check if the user exists
  const sql =` SELECT * FROM Resident WHERE email = ?`; // Assuming the table name is 'Resident'
  db.query(sql, [email], async (err, results) => {
    if (err) {
      console.error("Error querying database:", err.message);
      return res.status(500).send("Failed to log in.");
    }

    if (results.length === 0) {
      return res.status(404).send("User not found.");
    }

    const user = results[0];

    // Compare the provided password with the hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).send("Invalid credentials.");
    }

    // Generate JWT token with user id and role (0 for Resident, 1 for Admin)
    const token = jwt.sign(
      { id: user.id, role: user.role }, // role will now be a numeric value: 0 (Resident) or 1 (Admin)
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Return the token and role in the response
    return res.status(200).json({ token, role: user.role });
  });
});

module.exports = router;