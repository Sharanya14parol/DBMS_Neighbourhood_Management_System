const express = require("express");
const multer = require("multer");
const path = require("path");
const { addAmenity, getAllAmenities } = require("../controllers/amenityController");

const router = express.Router();

// File upload configuration
const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}_${file.originalname}`);
  },
});

const upload = multer({ storage });

// Routes
router.post("/api/amenities", upload.single("amenityImage"), addAmenity);
router.get("/api/getamenities", getAllAmenities);

module.exports = router;
