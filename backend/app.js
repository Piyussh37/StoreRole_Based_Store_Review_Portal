const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ✅ Fix: Allow frontend (React) to call backend
app.use(cors({
  origin: 'http://localhost:3000', // React frontend origin
  credentials: true, // only needed if using cookies or sessions
}));

app.use(express.json()); // ✅ Parse JSON requests before routes

// 🔗 Routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const adminRoutes = require('./routes/admin');
app.use('/api/admin', adminRoutes);

const userRoutes = require('./routes/user');
app.use('/api/user', userRoutes);

//  Default root route
app.get('/', (req, res) => {
  res.send('Store Rating App Backend is running!');
});

module.exports = app;
