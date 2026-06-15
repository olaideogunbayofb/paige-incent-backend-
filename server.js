const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const Submission = require('./models/Submission');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Health route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Form submission route
app.post('/api/submit-form', async (req, res) => {
  try {
    const { email, password, following, academicLevel, supportInterest } = req.body;

    // Validate required fields
    if (!email || !password || !following || !academicLevel || !supportInterest) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    // Validate password length
    if (password.length < 4) {
      return res.status(400).json({ error: 'Password must be at least 4 characters.' });
    }

    // Save to MongoDB
    const submission = new Submission({ email, password, following, academicLevel, supportInterest });
    await submission.save();

    res.status(201).json({ success: true, message: 'Form submitted successfully!' });
  } catch (error) {
    console.error('Submission error:', error);
    res.status(500).json({ error: 'Server error. Please try again later.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});