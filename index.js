require('dotenv').config(); // Load the secret .env file
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg'); // The Postgres library

const app = express();
app.use(cors());
app.use(express.json()); // Allow the server to read JSON sent from frontend

// Connect to Neon Database
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false } // Required for Neon
});

// Create the table automatically (if it doesn't exist)
pool.query(`
    CREATE TABLE IF NOT EXISTS messages (
        id SERIAL PRIMARY KEY,
        name TEXT,
        content TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
`).then(() => console.log("Table created successfully"))
  .catch(err => console.error("Error creating table", err));

// Route 1: Get all messages
app.get('/messages', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM messages ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Route 2: Post a new message
app.post('/messages', async (req, res) => {
    const { name, content } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO messages (name, content) VALUES ($1, $2) RETURNING *',
            [name, content]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});