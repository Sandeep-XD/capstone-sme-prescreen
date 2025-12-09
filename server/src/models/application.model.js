import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    sme: { type: mongoose.Schema.Types.ObjectId, ref: 'SME' },
    loanType: { type: String, required: true },
    amount: { type: Number },
    businessType: { type: String },
    status: {
      type: String,
      enum: ['draft', 'pending-validation', 'pre-screen-failed', 'pre-screen-passed'],
      default: 'draft',
    },
    requiredDocsVersion: { type: Number },
    requirementsSnapshot: { type: Array, default: [] },
    documents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Document' }],
    decision: {
      status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
      reason: { type: String },
      decidedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    },
  },
  { timestamps: true },
);

export default mongoose.model('Application', applicationSchema);

