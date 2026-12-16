const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const songRoutes = require('./routes/songRoutes');
const playlistRoutes = require('./routes/playlistRoutes');
const { protect } = require('./middleware/authMiddleware');

connectDB();

const app = express();

// CORS - Allow Netlify frontend + localhost for dev
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    process.env.FRONTEND_URL // Add this in Render: https://your-frontend.netlify.app
  ].filter(Boolean),
  credentials: true
}));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/songs', songRoutes);
app.use('/api/playlists', playlistRoutes);

// FIXED: Secure favourites/recent - use token, NOT email from body
const User = require('./models/User');
app.put('/api/update-favourites', protect, async (req, res) => {
  try {
    const { favourites } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { favourites },
      { new: true }
    ).select('-password');
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/update-recent', protect, async (req, res) => {
  try {
    const { recentSearches } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { recentSearches },
      { new: true }
    ).select('-password');
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/', (req, res) => {
  res.json({ message: 'Music Backend Running Successfully' });
});

// Health check for Render
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});