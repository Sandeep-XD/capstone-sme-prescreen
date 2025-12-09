import dotenv from 'dotenv';
import cloudinary from 'cloudinary';

dotenv.config();

export const port = process.env.PORT || 4000;
export const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/sme-prescreen';
export const jwtSecret = process.env.JWT_SECRET || 'dev_secret';
export const jwtRefreshSecret = process.env.JWT_REFRESH_SECRET || 'dev_refresh_secret';
export const storageMode = process.env.STORAGE_MODE || 'local';
export const localUploadPath = process.env.LOCAL_UPLOAD_PATH || './uploads';
export const clientOrigins =
  (process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://localhost:5174')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const cloudinaryClient = cloudinary.v2;

