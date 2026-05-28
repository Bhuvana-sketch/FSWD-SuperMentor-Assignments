const express = require("express");

const app = express();
const PORT = 3000;

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Hello Server!");
});

// About Route
app.get("/about", (req, res) => {
    res.send("This is the About Page.");
});

// Contact Route
app.get("/contact", (req, res) => {
    res.send("Contact us at support@example.com");
});

// Services Route
app.get("/services", (req, res) => {
    res.send("We provide Web Development and Node.js Services.");
});

// 404 Route
app.use((req, res) => {
    res.status(404).send("Page Not Found");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});