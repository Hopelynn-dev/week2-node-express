const express = require("express");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} request made to ${req.url}`);
    next();
});

app.use(express.static("public"));


app.post("/user", (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    res.json({
        message: `Hello, ${name}!`
    });
});

app.get("/user/:id", (req, res) => {

    const id = req.params.id;

    res.send(`User ${id} profile`);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

app.get("/status", (req, res) => {
  res.json({
    message: "Server is working fine",
    time: new Date()
  });
});