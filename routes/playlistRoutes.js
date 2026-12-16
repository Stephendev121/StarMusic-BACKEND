const express = require('express');
const router = express.Router();
const { getPlaylists, createPlaylist, addSongToPlaylist, deletePlaylist, removeSongFromPlaylist } = require('../controllers/playlistController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getPlaylists);
router.post('/', protect, createPlaylist);
router.post('/:id/add', protect, addSongToPlaylist);
router.delete('/:id', protect, deletePlaylist);
router.post('/:id/remove', protect, removeSongFromPlaylist);

module.exports = router;