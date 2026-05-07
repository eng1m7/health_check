const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "M123123m!",
  database: "healthcheck_db",
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL database");
  }
});

app.post("/contact", (req, res) => {
  const { firstName, lastName, gender, mobile, dob, email, language, message } = req.body;

  if (!firstName || !email) {
    return res.status(400).json({ error: "First name and email are required" });
  }

  const sql = `
    INSERT INTO contact_us 
    (first_name, last_name, gender, mobile, dob, email, language, message)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [firstName, lastName, gender, mobile, dob, email, language, message], err => {
    if (err) {
      return res.status(500).json({ error: "Error saving data" });
    }
    res.json({ message: "Contact form submitted successfully" });
  });
});

app.post("/calculate", (req, res) => {
  const { weight, height, age, gender, activity } = req.body;

  if (!weight || !height || !age || !gender || !activity) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
  const activityFactor = parseFloat(activity);
  const baseCalories =
    10 * weight + 6.25 * height - 5 * age + (gender === "male" ? 5 : -161);
  const calories = (baseCalories * activityFactor).toFixed(0);

  const sql = `
    INSERT INTO health_data 
    (weight, height, age, gender, activity, bmi, calories)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [weight, height, age, gender, activityFactor, bmi, calories], err => {
    if (err) {
      return res.status(500).json({ error: "Error saving calculation" });
    }
    res.json({ bmi, calories });
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
