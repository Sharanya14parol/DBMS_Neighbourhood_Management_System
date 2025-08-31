const mongoose = require("mongoose");
const Event = require("../models/Event");

mongoose.connect("mongodb://localhost:27017/Neighbourhood_db", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const events = [
  {
    event_id: 1,
    event_title: "Dasara Celebration",
    event_date: new Date("2024-10-03"),
    event_time: "10:00:00",
    location: "Community Hall",
    description: "Celebrate the spirit of Dasara with your neighbours",
    additional_details: "We expect your enthusiastic particapation"
  },
  {
    event_id: 2,
    event_title: "Deepavali Celebration",
    event_date: new Date("2024-10-23"),
    event_time: "10:00:00",
    location: "Prayer Hall",
    description: "Celebrate the festival of light with us !",
    additional_details: "Please ensure that you take care of your children while bursting crackers"
  },
  {
    event_id: 3,
    event_title: "New Year Party",
    event_date: new Date("2024-12-31"),
    event_time: "12:00:00",
    location: "Central hall",
    description: "Celebrate new year with us !",
    additional_details: "No drinking Please"
  },
  {
    event_id: 4,
    event_title: "Vishu",
    event_date: new Date("2025-04-14"),
    event_time: "09:00:00",
    location: "Parol",
    description: "New Year event",
    additional_details: "Lets celebrate our new year event"
  },
  {
    event_id: 5,
    event_title: "Bhootha kola",
    event_date: new Date("2025-05-11"),
    event_time: "19:15:00",
    location: "near pg",
    description: "traditional celebration",
    additional_details: "of coastal regions"
  }
];

Event.insertMany(events)
  .then(() => {
    console.log("Events inserted successfully!");
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("Insert failed:", err);
    mongoose.connection.close();
  });
