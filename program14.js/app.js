const express = require("express");
const app = express();

const logger = require("./middlewares/logger");
const validateRequest = require("./middlewares/validate");
const auth = require("./middlewares/auth");

app.use(express.json());

// use logging middleware (for all endpoints)
app.use(logger);

// PUBLIC ROUTE — no auth needed
app.get("/", (req, res) => {
    res.send("Welcome to My API");
});

// PROTECTED ROUTE — needs auth
app.post("/user", auth, validateRequest, (req, res) => {
    const { name } = req.body;

    res.json({
        message: "User created successfully",
        user: { name }
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
