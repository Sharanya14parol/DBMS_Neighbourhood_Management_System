const express = require("express");
const router = express.Router();
const { addAnnouncement, getAllAnnouncements } = require("../controllers/announcementController");

router.post("/announcements", addAnnouncement);
router.get("/getannouncements", getAllAnnouncements);

module.exports = router;
