// const mongoose = require("mongoose");
// const User = require("../models/User");

// mongoose.connect("mongodb://localhost:27017/Neighbourhood_db", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// });

// const users = [
//   {
//     resident_id: 1,
//     full_name: "Nayana",
//     apartment_no: "102",
//     phone_no: "9898989898",
//     email: "nayana@gmail.com",
//     password: "nayana", // You can hash this if needed
//     role: 0
//   },
//   {
//     resident_id: 2,
//     full_name: "Vinayak",
//     apartment_no: "103",
//     phone_no: "8898989898",
//     email: "vinayak@gmail.com",
//     password: "vinayak",
//     role: 0
//   },
//   {
//     resident_id: 3,
//     full_name: "Sharanya",
//     apartment_no: "101",
//     phone_no: "2345678909",
//     email: "abc@gmail.com",
//     password: "$2a$10$3TdkUi.1fQUVM9T9MA97EePFn.CCtGlf...", // hashed password
//     role: 0
//   },
//   {
//     resident_id: 4,
//     full_name: "Swathi",
//     apartment_no: "000",
//     phone_no: "1111111111",
//     email: "admin@gmail.com",
//     password: "$2a$10$kRuD0jMMdDYU1My800.asOZ3m86zdJ...", // hashed password
//     role: 1
//   },
//   {
//     resident_id: 5,
//     full_name: "Admin2",
//     apartment_no: "000",
//     phone_no: "1111111111",
//     email: "admin@omail.com",
//     password: "admin2",
//     role: 1
//   }
// ];

// User.insertMany(users)
//   .then(() => {
//     console.log("Users inserted successfully!");
//     mongoose.connection.close();
//   })
//   .catch((err) => {
//     console.error("Insert failed:", err);
//     mongoose.connection.close();
//   });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

async function seedUsers() {
  await mongoose.connect("mongodb://localhost:27017/Neighbourhood_db", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  const users = [
    {
      resident_id: 1,
      full_name: "Nayana",
      apartment_no: "102",
      phone_no: "9898989898",
      email: "nayana@gmail.com",
      password: await bcrypt.hash("nayana", 10),
      role: 0,
    },
    {
      resident_id: 2,
      full_name: "Vinayak",
      apartment_no: "103",
      phone_no: "8898989898",
      email: "vinayak@gmail.com",
      password: await bcrypt.hash("vinayak", 10),
      role: 0,
    },
    {
      resident_id: 3,
      full_name: "Sharanya",
      apartment_no: "101",
      phone_no: "2345678909",
      email: "abc@gmail.com",
      password: await bcrypt.hash("abc", 10),
      role: 0,
    },
    {
      resident_id: 4,
      full_name: "Swathi",
      apartment_no: "000",
      phone_no: "1111111111",
      email: "admin@gmail.com",
      password: await bcrypt.hash("admin", 10),
      role: 1,
    },
    {
      resident_id: 5,
      full_name: "Admin2",
      apartment_no: "000",
      phone_no: "1111111111",
      email: "admin@omail.com",
      password: await bcrypt.hash("admin2", 10),
      role: 1,
    },
  ];

  try {
    await User.deleteMany(); // Optional: clear old users
    await User.insertMany(users);
    console.log("Users inserted successfully!");
  } catch (err) {
    console.error("Insert failed:", err);
  } finally {
    mongoose.connection.close();
  }
}

seedUsers();
