import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRouter from './server/routes';
import { seedDatabase } from './server/seed';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/emon_portfolio';

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mount API router
app.use(apiRouter);

// Serve Admin Dashboard
app.get('/admin*', (req, res) => {
  res.sendFile(path.join(__dirname, 'server', 'admin', 'admin.html'));
});

// Serve static portfolio files from root directory
app.use(express.static(__dirname));

// Connect to MongoDB and seed database
async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 3000 // Fast timeout to fallback gracefully if local MongoDB isn't running
    });
    console.log('[Database] Connected to MongoDB successfully.');
    await seedDatabase();
  } catch (err) {
    console.warn('[Database Warning] MongoDB connection failed (running in offline mode or check connection). Using embedded fallback/mock persistence.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Portfolio & CMS Server running at http://0.0.0.0:${PORT}`);
    console.log(`🔐 Admin Dashboard available at http://0.0.0.0:${PORT}/admin`);
  });
}

startServer();
