import { createFromCloudinary, createFromLocal, staffValidate } from '../services/document.service.js';
import { generateUploadParams, isCloudinary } from '../services/storage.service.js';
import { recordAudit } from '../utils/audit.service.js';

export const uploadParamsController = async (req, res, next) => {
  try {
    if (!isCloudinary()) return res.status(400).json({ success: false, error: { message: 'Cloudinary disabled' } });
    const params = generateUploadParams({ folder: req.body.folder });
    res.json({ success: true, data: params });
  } catch (err) {
    next(err);
  }
};

export const uploadCloudinaryMetaController = async (req, res, next) => {
  try {
    const doc = await createFromCloudinary({
      applicationId: req.params.id,
      requirementKey: req.params.requirementKey,
      userId: req.user.id,
      metadata: req.body,
    });
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    next(err);
  }
};

export const uploadLocalController = async (req, res, next) => {
  try {
    const doc = await createFromLocal({
      applicationId: req.params.id,
      requirementKey: req.params.requirementKey,
      userId: req.user.id,
      file: req.file,
    });
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    next(err);
  }
};

export const staffValidateController = async (req, res, next) => {
  try {
    const doc = await staffValidate({
      documentId: req.params.id,
      status: req.body.status,
      reason: req.body.reason,
    });
    await recordAudit({
      actor: req.user.id,
      action: 'document.validate',
      document: doc._id,
      metadata: { status: req.body.status, reason: req.body.reason },
    });
    res.json({ success: true, data: doc });
  } catch (err) {
    next(err);
  }
};

