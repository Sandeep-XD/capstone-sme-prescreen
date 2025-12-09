import AuditLog from '../models/audit.model.js';

export const recordAudit = async ({ actor, action, application, document, metadata }) => {
  try {
    await AuditLog.create({ actor, action, application, document, metadata });
  } catch (err) {
    console.error('[audit] failed', err.message);
  }
};

