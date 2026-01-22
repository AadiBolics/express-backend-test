const express = require('express');
const cors = require('cors');
const app = express();

// 1. Allow the frontend to talk to this backend
app.use(cors()); 

// 2. A simple route to check if server is alive
app.get('/', (req, res) => {
    res.send("Express Backend is running!");
});

// 3. The route your frontend will actually use
app.get('/time', (req, res) => {
    const currentTime = new Date().toLocaleTimeString();
    res.json({ time: currentTime });
});

// 4. IMPORTANT: Listen on the port Render gives you
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});