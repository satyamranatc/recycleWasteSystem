-- SQL script to create default admin account
-- Note: You need to hash the password first using bcrypt
-- Run: node create-default-admin.js (recommended)
-- OR manually hash password and use the INSERT statement below

USE recycle_db;

-- Option 1: Use the Node.js script (recommended - handles password hashing)
-- node create-default-admin.js

-- Option 2: Manual SQL (requires bcrypt hash)
-- Generate hash: node -e "const bcrypt=require('bcryptjs');bcrypt.hash('admin123',10).then(h=>console.log(h))"
-- Then replace 'YOUR_HASH_HERE' with the generated hash

-- INSERT INTO users (name, password, role) 
-- VALUES ('admin', 'YOUR_HASH_HERE', 'admin')
-- ON DUPLICATE KEY UPDATE name=name;

-- Check existing admin accounts
SELECT id, name, role, created_at FROM users WHERE role = 'admin';

