// Database setup script - creates tables if they don't exist
const db = require("../config/db");
const fs = require("fs");
const path = require("path");

console.log("🔧 Setting up database tables...\n");

// Read the schema file
const schemaPath = path.join(__dirname, "schema.sql");
const schema = fs.readFileSync(schemaPath, "utf8");

// Split by semicolons and filter out comments and empty statements
const statements = schema
  .split(";")
  .map(s => s.trim())
  .filter(s => s && !s.startsWith("--") && s.length > 0);

let executed = 0;
let errors = 0;

// Execute each statement
statements.forEach((statement, index) => {
  if (statement.toLowerCase().includes("create database")) {
    // Skip CREATE DATABASE if it's just "IF NOT EXISTS" check
    console.log("⏭️  Skipping CREATE DATABASE (database should already exist)");
    return;
  }

  db.query(statement + ";", (err, results) => {
    if (err) {
      // Ignore "table already exists" errors
      if (err.code === "ER_TABLE_EXISTS_ERROR" || err.code === "ER_DUP_FIELDNAME") {
        console.log(`⚠️  Table/column already exists, skipping...`);
      } else {
        console.error(`❌ Error executing statement ${index + 1}:`, err.message);
        errors++;
      }
    } else {
      console.log(`✅ Executed statement ${index + 1}`);
      executed++;
    }

    // Check if this is the last statement
    if (index === statements.length - 1) {
      console.log(`\n📊 Summary: ${executed} statements executed, ${errors} errors`);
      if (errors === 0) {
        console.log("✅ Database setup completed!");
      } else {
        console.log("⚠️  Some errors occurred. Check the output above.");
      }
      process.exit(0);
    }
  });
});

// If no statements, exit
if (statements.length === 0) {
  console.log("❌ No SQL statements found in schema.sql");
  process.exit(1);
}

