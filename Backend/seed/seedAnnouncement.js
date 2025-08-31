const mongoose = require("mongoose");
const Announcement = require("../models/Announcement");

mongoose.connect("mongodb://localhost:27017/Neighbourhood_db", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const announcements = [
  {
    title: "event 1",
    content: "tomorrow at 5pm",
    date_posted: new Date("2024-12-29T16:28:25")
  },
  {
    title: "power cut",
    content: "2 days from now there will be power cut due to ...",
    date_posted: new Date("2025-01-01T03:07:59")
  },
  {
    title: "water supply off",
    content: "water supply will be off for 2 days",
    date_posted: new Date("2025-01-01T03:18:35")
  },
  {
    title: "General monthly meeting",
    content: "In Second floor",
    date_posted: new Date("2025-05-11T19:26:41")
  }
];

Announcement.insertMany(announcements)
  .then(() => {
    console.log("Announcements inserted successfully!");
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("Insert failed:", err);
    mongoose.connection.close();
  });

