-- Migration: Add password column to users table
-- Run this if your database already exists

USE recycle_db;

-- Add password column if it doesn't exist
ALTER TABLE users 
ADD COLUMN password VARCHAR(255) AFTER name;

-- Make firebase_uid and email optional (remove NOT NULL constraints if they exist)
ALTER TABLE users 
MODIFY COLUMN firebase_uid VARCHAR(100) UNIQUE,
MODIFY COLUMN email VARCHAR(150) UNIQUE;

