const mongoose = require("mongoose");
const Staff = require("../models/Staff");

mongoose.connect("mongodb://localhost:27017/Neighbourhood_db", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const staffMembers = [
  {
    full_name: "Shriya",
    role: "manager",
    contact_no: "2345678909",
    email: "shriya@gmail.com",
    shift_timing: "9am to 5pm"
  },
  {
    full_name: "Rahul",
    role: "Security",
    contact_no: "9876543212",
    email: "xyz@gmail.com",
    shift_timing: "6pm to 6am"
  },
  {
    full_name: "Kumari",
    role: "Assistant manager",
    contact_no: "2345678909",
    email: "kumari_puttur@gmail.com",
    shift_timing: "9am to 5pm"
  }
];

Staff.insertMany(staffMembers)
  .then(() => {
    console.log("Staff members inserted successfully!");
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("Insert failed:", err);
    mongoose.connection.close();
  });
