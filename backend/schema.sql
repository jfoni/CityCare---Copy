CREATE DATABASE IF NOT EXISTS citycare_db;
USE citycare_db;

-- Users Table
CREATE TABLE IF NOT EXISTS Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    role ENUM('User', 'Admin') DEFAULT 'User',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Complaints Table
CREATE TABLE IF NOT EXISTS Complaints (
    complaint_id VARCHAR(50) PRIMARY KEY,
    user_id INT,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(255) NOT NULL,
    image VARCHAR(255),
    status ENUM('Pending', 'Under Investigation', 'Resolved', 'Rejected') DEFAULT 'Pending',
    upvotes INT DEFAULT 0,
    submit_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE SET NULL
);

-- Payments Table (for Boost feature)
CREATE TABLE IF NOT EXISTS Payments (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    complaint_id VARCHAR(50),
    amount DECIMAL(10, 2),
    transaction_id VARCHAR(255),
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (complaint_id) REFERENCES Complaints(complaint_id)
);

-- Departments Table
CREATE TABLE IF NOT EXISTS Departments (
    department_id INT AUTO_INCREMENT PRIMARY KEY,
    department_name VARCHAR(100) NOT NULL,
    officer_name VARCHAR(255)
);

-- Complaint Assignment Table
CREATE TABLE IF NOT EXISTS Complaint_Assignment (
    assignment_id INT AUTO_INCREMENT PRIMARY KEY,
    complaint_id VARCHAR(50),
    department_id INT,
    assigned_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (complaint_id) REFERENCES Complaints(complaint_id) ON DELETE CASCADE,
    FOREIGN KEY (department_id) REFERENCES Departments(department_id) ON DELETE CASCADE
);

-- Complaint Status History Table
CREATE TABLE IF NOT EXISTS Complaint_Status (
    status_id INT AUTO_INCREMENT PRIMARY KEY,
    complaint_id VARCHAR(50),
    status ENUM('Pending', 'Under Investigation', 'Resolved', 'Rejected'),
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    FOREIGN KEY (complaint_id) REFERENCES Complaints(complaint_id) ON DELETE CASCADE
);
