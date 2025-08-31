const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "shashwath_09",
  database: "dbms",
});

db.connect((err) => {
  if (err) throw err;
  console.log("Database connected");
});

module.exports = db;
