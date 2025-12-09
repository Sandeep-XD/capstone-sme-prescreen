import mongoose from 'mongoose';

const requirementItemSchema = new mongoose.Schema(
  {
    key: { type: String, required: true },
    label: { type: String, required: true },
    mandatory: { type: Boolean, default: true },
    fileTypes: [{ type: String }],
    maxSizeBytes: { type: Number, default: 5 * 1024 * 1024 },
    minPages: { type: Number, default: 1 },
    examples: [{ type: String }],
  },
  { _id: false },
);

const requirementSetSchema = new mongoose.Schema(
  {
    loanType: { type: String, required: true },
    businessTypes: [{ type: String, required: true }],
    version: { type: Number, default: 1 },
    requirements: [requirementItemSchema],
  },
  { timestamps: true },
);

export default mongoose.model('RequirementSet', requirementSetSchema);

