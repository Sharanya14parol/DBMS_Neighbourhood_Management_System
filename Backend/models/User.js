// const db = require('../config/db');

// const createUserTable = () => {
//   const sql = `
//     CREATE TABLE IF NOT EXISTS User (
//       user_id INT AUTO_INCREMENT PRIMARY KEY,
//       username VARCHAR(255) UNIQUE,
//       password VARCHAR(255),
//       email VARCHAR(255) UNIQUE,
//       is_admin BOOLEAN DEFAULT false
//     )
//   `;
//   db.query(sql, (err) => {
//     if (err) throw err;
//     console.log('User table created');
//   });
// };

// module.exports = createUserTable;
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  resident_id: { type: Number, unique: true,sparse: true },
  full_name: String,
  apartment_no: String,
  phone_no: String,
  email: String,
  password: String, // Can be plaintext or hashed bcrypt string
  role: Number      // 0 = resident, 1 = admin (optional to define enum/role labels)
});

module.exports = mongoose.model("User", userSchema);
