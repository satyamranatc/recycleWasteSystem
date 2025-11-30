// Script to create default admin account
const db = require("../config/db");
const bcrypt = require("bcryptjs");

// Default admin credentials
const DEFAULT_ADMIN_NAME = "admin";
const DEFAULT_ADMIN_PASSWORD = "admin123"; // Change this to a secure password

async function createDefaultAdmin() {
  try {
    console.log("🔧 Creating default admin account...\n");

    // Check if admin already exists
    db.query("SELECT * FROM users WHERE name = ? AND role = 'admin'", [DEFAULT_ADMIN_NAME], async (err, results) => {
      if (err) {
        console.error("❌ Database error:", err.message);
        process.exit(1);
      }

      if (results.length > 0) {
        console.log(`⚠️  Admin account '${DEFAULT_ADMIN_NAME}' already exists!`);
        console.log(`   ID: ${results[0].id}`);
        console.log(`\n💡 To reset the password, delete the account first or use a different name.`);
        process.exit(0);
      }

      // Hash the password
      console.log("🔐 Hashing password...");
      const hash = await bcrypt.hash(DEFAULT_ADMIN_PASSWORD, 10);
      console.log("✅ Password hashed");

      // Insert admin account
      db.query(
        "INSERT INTO users (name, password, role) VALUES (?, ?, 'admin')",
        [DEFAULT_ADMIN_NAME, hash],
        (err, result) => {
          if (err) {
            console.error("❌ Error creating admin:", err.message);
            process.exit(1);
          }

          console.log(`\n✅ Default admin account created successfully!`);
          console.log(`   ID: ${result.insertId}`);
          console.log(`   Name: ${DEFAULT_ADMIN_NAME}`);
          console.log(`   Role: admin`);
          console.log(`\n📝 Default Login Credentials:`);
          console.log(`   Username: ${DEFAULT_ADMIN_NAME}`);
          console.log(`   Password: ${DEFAULT_ADMIN_PASSWORD}`);
          console.log(`\n⚠️  IMPORTANT: Change the default password after first login!`);
          console.log(`\n🔗 Login at: http://localhost:3000/login?role=admin`);
          
          process.exit(0);
        }
      );
    });
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

createDefaultAdmin();

