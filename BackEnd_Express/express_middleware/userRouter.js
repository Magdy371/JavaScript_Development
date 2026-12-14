const express = require('express');
const router = express.Router();
router.get('/login', (req, res) => {
    res.send('<h1>Login page</h1>')
})

router.get('/register', (req, res) => {
    res.send('<h1>Register page</h1>')
})

router.get('/profile', (req, res) => {
    res.send('<h1>Profile page</h1>')
})

module.exports = router;

