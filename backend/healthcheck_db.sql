CREATE DATABASE healthcheck_db;
USE healthcheck_db;

CREATE TABLE contact_us (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50),
  last_name VARCHAR(50),
  gender VARCHAR(10),
  mobile VARCHAR(15),
  dob DATE,
  email VARCHAR(100),
  language VARCHAR(20),
  message TEXT
);

CREATE TABLE health_data (
  id INT AUTO_INCREMENT PRIMARY KEY,
  weight FLOAT,
  height FLOAT,
  age INT,
  gender VARCHAR(10),
  activity FLOAT,
  bmi FLOAT,
  calories FLOAT
);


