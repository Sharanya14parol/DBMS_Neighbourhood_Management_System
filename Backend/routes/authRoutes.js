
const express = require("express");
const authController = require("../controllers/authController");// const loginController = require("../controllers/loginController");
const router = express.Router();
// Registration route
// router.use("/api", authController);
// router.use("/api/auth", authController);
router.use("/", authController);
module.exports = router;
