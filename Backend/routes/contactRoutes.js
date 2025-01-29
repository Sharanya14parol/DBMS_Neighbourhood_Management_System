const express = require("express");
const router = express.Router();
const { addContact, getAllContacts } = require("../controllers/contactController");

// Route to handle adding a new contact
router.post("/sendcontacts", addContact);

// Route to fetch all contacts (optional, for admin or testing)
router.get("/getcontacts", getAllContacts);

module.exports = router;
