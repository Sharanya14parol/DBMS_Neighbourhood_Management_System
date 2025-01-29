// const express = require('express');
// const router = express.Router();
// const { register, login } = require('../controllers/authController');

// router.post('/register', register);
// router.post('/login', login);

// module.exports = router;
const express = require("express");
const authController = require("../controllers/authController");
// const { login } = require('../controllers/loginController');
// const loginController = require("../controllers/loginController");
const router = express.Router();
// Registration route
router.use("/api", authController);
router.use("/api/auth", authController);
module.exports = router;
