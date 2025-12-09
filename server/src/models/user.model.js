import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    name: { type: String },
    role: { type: String, enum: ['applicant', 'staff', 'admin'], default: 'applicant' },
    refreshToken: { type: String },
  },
  { timestamps: true },
);

export default mongoose.model('User', userSchema);

