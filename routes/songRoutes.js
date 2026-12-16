const express = require('express');
const { getSongs, searchSongs, createSong, updateSong, deleteSong, downloadSong } = require('../controllers/songController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/search', searchSongs);
router.get('/', getSongs);
router.get('/:id/download', downloadSong);
router.post('/', protect, adminOnly, createSong);
router.put('/:id', protect, adminOnly, updateSong);
router.delete('/:id', protect, adminOnly, deleteSong);

module.exports = router;