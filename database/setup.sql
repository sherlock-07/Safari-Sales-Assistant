-- ============================================================
-- Safari Sales OS — Database Setup Script
-- Run this once as your MySQL root/admin user
-- ============================================================

-- 1. Create the database
CREATE DATABASE IF NOT EXISTS safari_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

-- 2. Create the dedicated application user
CREATE USER IF NOT EXISTS 'safari_user'@'localhost'
    IDENTIFIED BY 'Safari@2026';

-- 3. Grant full privileges on the safari_db only
GRANT ALL PRIVILEGES ON safari_db.* TO 'safari_user'@'localhost';

-- 4. Apply changes
FLUSH PRIVILEGES;

-- 5. Verify
SHOW DATABASES LIKE 'safari_db';
SELECT User, Host FROM mysql.user WHERE User = 'safari_user';
