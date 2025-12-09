import crypto from 'crypto';
import path from 'path';
import { cloudinaryClient, storageMode, localUploadPath } from '../config/index.js';

export const isCloudinary = () => storageMode === 'cloudinary';

export const generateUploadParams = ({ folder }) => {
  if (!isCloudinary()) {
    throw new Error('Cloudinary mode disabled');
  }
  const timestamp = Math.round(Date.now() / 1000);
  const paramsToSign = { folder, timestamp };
  const signature = cloudinaryClient.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET || '',
  );
  return {
    ...paramsToSign,
    signature,
    apiKey: process.env.CLOUDINARY_API_KEY,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
  };
};

export const buildLocalUrl = (filePath) => {
  const relative = filePath.split(localUploadPath).pop();
  return path.posix.join('/uploads', relative.replace(/\\/g, '/'));
};

