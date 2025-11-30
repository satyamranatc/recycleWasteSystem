// Quick script to check database structure
const db = require("../config/db");

console.log("🔍 Checking database structure...\n");

// Check if password column exists
db.query("DESCRIBE users", (err, results) => {
  if (err) {
    console.error("❌ Error connecting to database:", err.message);
    console.error("\n💡 Make sure:");
    console.error("   1. MySQL is running");
    console.error("   2. Database 'recycle_db' exists");
    console.error("   3. User credentials in config/db.js are correct");
    process.exit(1);
  }

  console.log("✅ Database connection successful!\n");
  console.log("📋 Users table structure:");
  console.table(results);

  const hasPassword = results.some(col => col.Field === "password");
  
  if (!hasPassword) {
    console.log("\n❌ Password column is missing!");
    console.log("💡 Run this SQL command:");
    console.log("   ALTER TABLE users ADD COLUMN password VARCHAR(255) AFTER name;");
    console.log("\n   Or run: mysql -u root -p recycle_db < database/migration_add_password.sql");
  } else {
    console.log("\n✅ Password column exists!");
  }

  process.exit(0);
});

