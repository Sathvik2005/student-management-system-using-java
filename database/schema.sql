CREATE DATABASE IF NOT EXISTS sms_db;
USE sms_db;

CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    department VARCHAR(50)
);

INSERT INTO students (first_name, last_name, email, department) VALUES 
('John', 'Doe', 'john.doe@example.com', 'Computer Science'),
('Jane', 'Smith', 'jane.smith@example.com', 'Electrical Engineering'),
('Mike', 'Johnson', 'mike.johnson@example.com', 'Mechanical Engineering');
