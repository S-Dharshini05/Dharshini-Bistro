const mysql = require("mysql2");
const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();

/* =========================
   DATABASE CONNECTION
========================= */

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl: {}
});

db.connect((err) => {
    if (err) {
        console.log("❌ DB Connection Failed");
        console.log(err);
    } else {
        console.log("✅ Connected to TiDB");
    }
});

/* =========================
   MIDDLEWARE
========================= */

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

/* =========================
   HOME PAGE
========================= */

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

/* =========================
   ORDER API
========================= */

app.post("/api/order", (req, res) => {

    const { items, total } = req.body;

    const sql =
        "INSERT INTO orders (items, total) VALUES (?, ?)";

    db.query(
        sql,
        [JSON.stringify(items), total],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            res.json({
                success: true,
                message: "Order saved successfully"
            });
        }
    );
});

/* =========================
   GET ORDERS
========================= */

app.get("/api/orders", (req, res) => {

    const sql =
        "SELECT * FROM orders ORDER BY created_at DESC";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.json(results);
    });
});

/* =========================
   FEEDBACK API
========================= */

app.post("/api/feedback", (req, res) => {

    const { name, rating, message } = req.body;

    const sql =
        "INSERT INTO feedback (name, rating, message) VALUES (?, ?, ?)";

    db.query(
        sql,
        [name, rating, message],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            res.json({
                success: true,
                message: "Feedback saved successfully"
            });
        }
    );
});

/* =========================
   GET FEEDBACK
========================= */

app.get("/api/feedback", (req, res) => {

    const sql =
        "SELECT * FROM feedback ORDER BY created_at DESC";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.json(results);
    });
});

/* =========================
   TEST DATABASE
========================= */

app.get("/test-db", (req, res) => {

    db.query("SELECT 1", (err) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.json({
            success: true,
            message: "Database working correctly"
        });
    });

});

/* =========================
   404 PAGE
========================= */

app.use((req, res) => {
    res.status(404).send("Page not found");
});

/* =========================
   START SERVER
========================= */

app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});