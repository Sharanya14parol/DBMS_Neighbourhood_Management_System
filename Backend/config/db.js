const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'doraemon2004',  // Replace with your MySQL password
  database: 'DBMS'  // Replace with your database name
});

db.connect(err => {
  if (err) throw err;
  console.log('Database connected');
});

module.exports = db;
