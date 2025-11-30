const mysql = require("mysql2");

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "_lakshita_003",
  database: process.env.DB_NAME || "recycle_db"
});

db.getConnection((err) => {
  if (err) {
    console.error("MySQL connection failed:", err);
  } else {
    console.log("✅ MySQL Connected Successfully");
  }
});

module.exports = db;
