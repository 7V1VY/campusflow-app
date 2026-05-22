const express = require('express');
const app = express();
app.use(express.json());

const USERS = { "admin": "password123" };

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (USERS[username] && USERS[username] === password) {
        return res.status(200).json({ success: true, message: "Welcome to CampusFlow!" });
    }
    return res.status(401).json({ success: false, message: "Invalid credentials" });
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: "UP", timestamp: new Date() });
});

if (process.env.NODE_ENV !== 'test') {
    const PORT = 3000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;