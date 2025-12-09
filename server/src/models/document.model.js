import mongoose from 'mongoose';

const validationResultSchema = new mongoose.Schema(
  {
    valid: { type: Boolean, default: false },
    errors: [{ type: String }],
    checkedAt: { type: Date },
  },
  { _id: false },
);

const documentSchema = new mongoose.Schema(
  {
    application: { type: mongoose.Schema.Types.ObjectId, ref: 'Application', required: true },
    requirementKey: { type: String, required: true },
    label: { type: String },
    storageType: { type: String, enum: ['cloudinary', 'local'], default: 'local' },
    storageUrl: { type: String },
    cloudinaryId: { type: String },
    mimeType: { type: String },
    sizeBytes: { type: Number },
    pages: { type: Number },
    status: { type: String, enum: ['pending', 'validated', 'rejected'], default: 'pending' },
    validationResult: validationResultSchema,
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    staffNotes: { type: String },
  },
  { timestamps: true },
);

export default mongoose.model('Document', documentSchema);

