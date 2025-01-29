//staffRoutes.js
const express = require('express');
const router = express.Router();
const staffController = require('../controllers/staffController');

// Create a new staff member
router.post('/addStaff', staffController.addStaff);
router.get('/getAllStaff', staffController.getAllStaff);
module.exports = router;