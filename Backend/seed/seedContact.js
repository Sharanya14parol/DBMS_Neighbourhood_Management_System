const mongoose = require("mongoose");
const Contact = require("../models/Contact");

mongoose.connect("mongodb://localhost:27017/Neighbourhood_db", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const contacts = [
  {
    resident_id: 10,
    subject: "Street light damage",
    message: "Please get our street light repaired",
    date_sent: new Date("2025-01-02T13:15:37")
  },
  {
    resident_id: 9,
    subject: "Water leakage",
    message: "Please get our colony water tap fixed",
    date_sent: new Date("2025-01-02T13:17:02")
  }
];

Contact.insertMany(contacts)
  .then(() => {
    console.log("Contacts inserted successfully!");
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("Insert failed:", err);
    mongoose.connection.close();
  });
