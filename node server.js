const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware to parse incoming JSON requests
app.use(express.json());

// 1. Database Connection
// Replace with your local URI or MongoDB Atlas connection string
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/reviewsDB';

mongoose.connect(MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB'))
  .catch(err => console.error('Database connection error:', err));

// 2. Define the Review Schema & Model
const reviewSchema = new mongoose.Schema({
  userName: { 
    type: String, 
    required: [true, 'User name is required'],
    trim: true 
  },
  rating: { 
    type: Number, 
    required: [true, 'Rating is required'], 
    min: 1, 
    max: 5 
  },
  comment: { 
    type: String, 
    required: [true, 'Review comment is required'],
    trim: true 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

const Review = mongoose.model('Review', reviewSchema);

// 3. API Endpoint to Save a Review
app.post('/api/reviews', async (req, res) => {
  try {
    const { userName, rating, comment } = req.body;

    // Direct object creation and database storage
    const newReview = new Review({
      userName,
      rating,
      comment
    });

    const savedReview = await newReview.save();
    
    res.status(201).json({
      success: true,
      message: 'Review saved successfully!',
      data: savedReview
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// 4. API Endpoint to Fetch All Reviews (Optional but helpful)
app.get('/api/reviews', async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
