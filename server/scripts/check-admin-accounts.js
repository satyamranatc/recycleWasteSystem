// Script to check and create admin account
const db = require("../config/db");
const bcrypt = require("bcryptjs");

console.log("🔍 Checking admin accounts in users table...\n");

// First, check what admin accounts exist
db.query("SELECT id, name, role, password FROM users WHERE role = 'admin'", async (err, results) => {
  if (err) {
    console.error("❌ Database error:", err.message);
    process.exit(1);
  }

  console.log(`📋 Found ${results.length} admin account(s):\n`);
  
  if (results.length > 0) {
    results.forEach((admin, index) => {
      console.log(`${index + 1}. ID: ${admin.id}, Name: ${admin.name}, Has Password: ${admin.password ? 'Yes' : 'No'}`);
    });
  } else {
    console.log("⚠️  No admin accounts found in users table!");
  }

  console.log("\n" + "=".repeat(50));
  console.log("💡 To create a new admin account, use the register page:");
  console.log("   1. Go to: http://localhost:3000/select-role");
  console.log("   2. Click 'Admin'");
  console.log("   3. Click 'Create new account'");
  console.log("   4. Enter your name and password");
  console.log("\n   OR run this SQL:");
  console.log("   INSERT INTO users (name, password, role) VALUES ('yourname', 'hashed_password', 'admin');");
  
  process.exit(0);
});

