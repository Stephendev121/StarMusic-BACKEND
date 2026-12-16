const Song = require('../models/Song');

// GET /api/songs
const getSongs = async (req, res) => {
  try {
    const songs = await Song.find().sort({ createdAt: -1 });
    res.json(songs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/songs/search?q=
const searchSongs = async (req, res) => {
  try {
    const query = req.query.q || '';
    const songs = await Song.find({
      $or: [
        { trackName: { $regex: query, $options: 'i' } },
        { artistName: { $regex: query, $options: 'i' } },
        { album: { $regex: query, $options: 'i' } },
        { genre: { $regex: query, $options: 'i' } }
      ]
    });
    res.json(songs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/songs (Admin)
const createSong = async (req, res) => {
  try {
    const { trackName, artistName, previewUrl } = req.body;
    if (!trackName || !artistName || !previewUrl) {
      return res.status(400).json({ message: 'trackName, artistName and previewUrl are required' });
    }
    const song = await Song.create(req.body);
    res.status(201).json(song);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/songs/:id (Admin)
const updateSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!song) return res.status(404).json({ message: 'Song not found' });
    res.json(song);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/songs/:id (Admin)
const deleteSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id);
    if (!song) return res.status(404).json({ message: 'Song not found' });
    res.json({ message: 'Song deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/songs/:id/download
// Real download: proxy the mp3 file through backend with attachment headers
// so browser downloads file instead of just playing it in a new tab
const downloadSong = async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ message: 'Song not found' });
    if (!song.previewUrl) return res.status(404).json({ message: 'No audio file for this song' });

    const fileName = `${song.trackName || 'song'}.mp3`.replace(/[^a-zA-Z0-9.\-_ ]/g, '');

    // Try to fetch + pipe the file through backend
    try {
      const response = await fetch(song.previewUrl);
      if (!response.ok) throw new Error('Upstream fetch failed');

      res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
      res.setHeader('Content-Type', response.headers.get('content-type') || 'audio/mpeg');
      const length = response.headers.get('content-length');
      if (length) res.setHeader('Content-Length', length);

      // Stream to client
      const reader = response.body.getReader();
      const pump = async () => {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          res.write(Buffer.from(value));
        }
        res.end();
      };
      await pump();
    } catch (fetchErr) {
      // Fallback: if upstream blocks proxying, redirect as before
      console.log('Proxy download failed, redirecting:', fetchErr.message);
      res.redirect(song.previewUrl);
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getSongs, searchSongs, createSong, updateSong, deleteSong, downloadSong };