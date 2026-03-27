const express = require("express");
const mysql = require('mysql2');
const cors = require("cors");
const path = require('path');

const app = express();
const PORT = process.env.PORT||3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));


// DB Connection
require('dotenv').config();
const db = mysql.createConnection({
  host: process.env.MYSQLHOST,
  port: process.env.MYSQLPORT,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQLDATABASE,
});
db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to Railway MySQL");
  }
});

// API
app.post("/complaints", (req, res) => {
    const { name, block, door, complaint } = req.body;

    const sql = "INSERT INTO complaints (name, block_name, door_no, complaint) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, block, door, complaint], (err, result) => {
        if (err) {
    console.error("INSERT ERROR:", err);
    return res.status(500).send(err.message);
        } else {
            res.send("Complaint submitted successfully");
        }
    });
});  


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

