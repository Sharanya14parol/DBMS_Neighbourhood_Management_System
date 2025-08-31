// const db = require('../config/db');

// // Create Candidate table if it doesn't exist
// const createCandidateTable = `
//   CREATE TABLE IF NOT EXISTS Candidate (
//     candidate_id INT AUTO_INCREMENT PRIMARY KEY,
//     resident_id INT UNIQUE,
//     profile_picture VARCHAR(255),
//     total_votes INT DEFAULT 0,
//     FOREIGN KEY (resident_id) REFERENCES Resident(resident_id) ON DELETE CASCADE
//   );
// `;

// db.query(createCandidateTable, (err) => {
//   if (err) console.error('Error creating Candidate table:', err);
//   else console.log('Candidate table ensured to exist.');
// });

// module.exports = db;
