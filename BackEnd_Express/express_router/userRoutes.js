const express = require("express");
const path = require("path");
const router = express.Router();

router.get("/IP", (req, res) => {
    const ip = req.ip;
    res.send("Your ip is: " + ip);
});

// POST request for /users
router.post("/", (req, res) => {
    res.send("Creating a new user");
});
// Show user profile HTML page from assets folder
router.get("/profile", (req, res) => {
    res.sendFile(path.join(__dirname, "assets", "index.html"));
});

// GET request for /users/:id
router.get("/:id", (req, res) => {
    const userId = req.params.id;
    res.send(`User details for user with id: ${userId}`);
});


module.exports = router;