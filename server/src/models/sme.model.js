import mongoose from 'mongoose';

const smeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    businessType: { type: String, required: true },
    pan: { type: String },
    gstin: { type: String },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);

export default mongoose.model('SME', smeSchema);

