const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  trackName: { type: String, required: true },
  artistName: { type: String, required: true },
  previewUrl: { type: String, required: true },
  artworkUrl: { type: String, default: '' },
  album: { type: String, default: '' },
  genre: { type: String, default: '' },
  duration: { type: Number, default: 0 },
  trackId: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('Song', songSchema);