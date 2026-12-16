require('dotenv').config();
const mongoose = require('mongoose');
const Song = require('./models/Song');
const User = require('./models/User');

console.log('MONGO_URI loaded:', process.env.MONGO_URI ? 'YES' : 'NO - .env problem');

const songsList = [
  { trackName: "Blinding Lights", artistName: "The Weekend", album: "After Hours", genre: "Pop", duration: 203, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", artworkUrl: "https://picsum.photos/seed/blinding/600/600", trackId: 1 },
  { trackName: "Shape of You", artistName: "Ed Sheeran", album: "Divide", genre: "Pop", duration: 234, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", artworkUrl: "https://picsum.photos/seed/shape/600/600", trackId: 2 },
  { trackName: "Levitating", artistName: "Dua Lipa", album: "Future Nostalgia", genre: "Pop", duration: 203, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", artworkUrl: "https://picsum.photos/seed/levitating/600/600", trackId: 3 },
  { trackName: "Tum Se Hi", artistName: "Mohit Chauhan", album: "Jab We Met", genre: "Bollywood", duration: 312, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", artworkUrl: "https://picsum.photos/seed/tumsehi/600/600", trackId: 4 },
  { trackName: "Raabta", artistName: "Arijit Singh", album: "Agent Vinod", genre: "Bollywood", duration: 240, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", artworkUrl: "https://picsum.photos/seed/raabta/600/600", trackId: 5 },
  { trackName: "Kesariya", artistName: "Arijit Singh", album: "Brahmastra", genre: "Bollywood", duration: 268, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", artworkUrl: "https://picsum.photos/seed/kesariya/600/600", trackId: 6 },
  { trackName: "Vikram Title Track", artistName: "Anirudh Ravichander", album: "Vikram", genre: "Tamil", duration: 185, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", artworkUrl: "https://picsum.photos/seed/vikram/600/600", trackId: 7 },
  { trackName: "Arabic Kuthu", artistName: "Anirudh Ravichander", album: "Beast", genre: "Tamil", duration: 272, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", artworkUrl: "https://picsum.photos/seed/kuthu/600/600", trackId: 8 },
  { trackName: "Hukum", artistName: "Anirudh Ravichander", album: "Jailer", genre: "Tamil", duration: 210, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", artworkUrl: "https://picsum.photos/seed/hukum/600/600", trackId: 9 },
  { trackName: "Calm Down", artistName: "Rema", album: "Rave & Roses", genre: "Afrobeats", duration: 239, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", artworkUrl: "https://picsum.photos/seed/calmdown/600/600", trackId: 10 },
  { trackName: "Peaches", artistName: "Justin Bieber", album: "Justice", genre: "R&B", duration: 198, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", artworkUrl: "https://picsum.photos/seed/peaches/600/600", trackId: 11 },
  { trackName: "Starboy", artistName: "The Weekend", album: "Starboy", genre: "R&B", duration: 230, previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", artworkUrl: "https://picsum.photos/seed/starboy/600/600", trackId: 12 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seed!');

    // 1. Create Admin User - only if not exists
    const adminExists = await User.findOne({ email: 'admin@music.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@music.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('✅ Admin created: admin@music.com / admin123');
    } else {
      console.log('Admin already exists, skipping');
    }

    // 2. Create Demo User - for mentor to test normal login
    const demoExists = await User.findOne({ email: 'demo@music.com' });
    if (!demoExists) {
      await User.create({
        name: 'Demo User',
        email: 'demo@music.com',
        password: 'demo123',
        role: 'user'
      });
      console.log('✅ Demo user created: demo@music.com / demo123');
    }

    // 3. Seed Songs - only if DB is empty, NEVER delete existing songs
    const songCount = await Song.countDocuments();
    if (songCount === 0) {
      await Song.insertMany(songsList);
      console.log(`✅ ${songsList.length} Songs inserted successfully!`);
    } else {
      console.log(`Songs already exist (${songCount} songs), skipping seed. Your admin-added songs are safe.`);
    }

    console.log('Seed finished!');
    process.exit(0);
  } catch (err) {
    console.log('MongoDB Error:', err.message);
    process.exit(1);
  }
}
seed();