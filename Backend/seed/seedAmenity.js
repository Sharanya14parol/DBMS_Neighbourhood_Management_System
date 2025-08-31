const mongoose = require("mongoose");
const Amenity = require("../models/Amenity");

mongoose.connect("mongodb://localhost:27017/Neighbourhood_db", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const amenities = [
  {
    amenity_name: "Swimming pool",
    availability_schedule: "9 am to 9 pm",
    description: "A large, outdoor swimming pool for residents to relax and exercise",
    rules_and_regulations: [
      "No diving ,",
      "Children must be supervised by adults"
    ],
    amenity_image: "1738256893066_pool.jpg"
  },
  {
    amenity_name: "Gym",
    availability_schedule: "6am to 10pm",
    description: "A fully equipped fitness center with strength and cardio equipment",
    rules_and_regulations: [
      "Proper gym attire required ,",
     "No food or drinks allowed"
    ],
    amenity_image: "1735709210919_gym.jpg"
  },
  {
    amenity_name: "Gaming room",
    availability_schedule: "9 am to 9 pm",
    description: "Interactive Entertainment Zone",
    rules_and_regulations: [
      "Children under 12 must be supervised by an adult   ,","Report any damages or malfunctions to the facility manager immediately   "
    ],
    amenity_image: "1735710562247_video.jpg"
  },
];

Amenity.insertMany(amenities)
  .then(() => {
    console.log("Amenities inserted");
    mongoose.connection.close();
  })
  .catch((err) => console.log("Insert failed", err));
