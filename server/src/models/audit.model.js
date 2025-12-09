import mongoose from 'mongoose';

const auditSchema = new mongoose.Schema(
  {
    actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    action: { type: String, required: true },
    application: { type: mongoose.Schema.Types.ObjectId, ref: 'Application' },
    document: { type: mongoose.Schema.Types.ObjectId, ref: 'Document' },
    metadata: { type: Object },
  },
  { timestamps: true },
);

export default mongoose.model('AuditLog', auditSchema);

