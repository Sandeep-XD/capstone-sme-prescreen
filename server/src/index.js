import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './app.js';
import { mongoUri, port } from './config/index.js';

dotenv.config();

const start = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log(`[db] Connected to Mongo at ${mongoUri}`);
    app.listen(port, () => {
      console.log(`[server] Listening on port ${port}`);
    });
  } catch (err) {
    console.error('[server] Failed to start', err);
    process.exit(1);
  }
};

start();

