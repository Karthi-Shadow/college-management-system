
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();

// Allowed frontend origins
const allowedOrigins = [
    'http://localhost:5173',
    'https://college-management-system-kewk.netlify.app'
];

// Middleware
app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Import routes
const studentRoutes = require('./routes/studentRoutes');
const facultyRoutes = require('./routes/facultyRoutes');
const courseRoutes = require('./routes/courseRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const authRoutes = require('./routes/authRoutes');

const verifyToken = require('./middleware/authMiddleware');

// Authentication API
app.use('/api/auth', authRoutes);

// College management APIs
app.use('/api/students', verifyToken, studentRoutes);
app.use('/api/faculty', verifyToken, facultyRoutes);
app.use('/api/courses', verifyToken, courseRoutes);
app.use('/api/departments', verifyToken, departmentRoutes);

// Test API
app.get('/', (req, res) => {
    res.send('College Management API is running!');
});

// Server port (Render assigns this automatically)
const PORT = process.env.PORT || 3000;

// MongoDB connection
mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('Connected to MongoDB');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log('MongoDB connection error:', error);
    });
