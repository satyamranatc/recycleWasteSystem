-- Ready-to-use SQL query to insert admin user
-- Password: admin123 (already hashed)

USE recycle_db;

-- Insert admin user with hashed password
INSERT INTO users (name, password, role) 
VALUES ('admin', '$2a$10$MPSuIliS21vuw1Tusf90oeoZIU/M2yqo3zOJ96KLQzeHfirVH4XT.', 'admin');

-- Verify the admin was created
SELECT id, name, role, created_at FROM users WHERE role = 'admin';

-- Default login credentials:
-- Username: admin
-- Password: admin123
-- ⚠️  IMPORTANT: Change the password after first login!

