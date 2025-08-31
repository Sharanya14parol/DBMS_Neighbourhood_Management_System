// const db = require('../config/db');

// const createContactTable = () => {
//   const sql = `
//     CREATE TABLE IF NOT EXISTS Contact (
//       contact_id INT AUTO_INCREMENT PRIMARY KEY,
//       resident_id INT NOT NULL,
//       subject VARCHAR(255),
//       message TEXT,
//       date_sent DATETIME DEFAULT CURRENT_TIMESTAMP,
//       FOREIGN KEY (resident_id) REFERENCES Resident(resident_id) ON DELETE CASCADE
//     )
//   `;
  
//   db.query(sql, (err) => {
//     if (err) throw err;
//     console.log('Contact table created or already exists');
//   });
// };

// module.exports = createContactTable;
const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  resident_id: { type: Number, required: true },
  subject: String,
  message: String,
  date_sent: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Contact", contactSchema);
