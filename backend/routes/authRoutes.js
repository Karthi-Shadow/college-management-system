
const express = require('express');
const router = express.Router();

const {
    register,
    login,
    getCurrentUser,
    logout
} = require('../controllers/authController');

const upload = require('../middleware/upload');
const verifyToken = require('../middleware/authMiddleware');

// Registration with profile picture
router.post('/register', upload.single('profileImage'), register);

// Login
router.post('/login', login);

// Check logged-in user
router.get('/me', verifyToken, getCurrentUser);

// Logout
router.post('/logout', logout);

module.exports = router;
