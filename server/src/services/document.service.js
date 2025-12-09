import fs from 'fs/promises';
import path from 'path';
import pdfParse from 'pdf-parse';
import Document from '../models/document.model.js';
import Application from '../models/application.model.js';
import { buildLocalUrl, isCloudinary } from './storage.service.js';
import { matchesPan, matchesGstin } from '../utils/regex.js';

const findRequirement = (application, requirementKey) =>
  (application.requirementsSnapshot || []).find((r) => r.key === requirementKey);

export const createFromCloudinary = async ({ applicationId, requirementKey, userId, metadata }) => {
  const application = await Application.findById(applicationId);
  if (!application) throw new Error('Application not found');
  const requirement = findRequirement(application, requirementKey);
  if (!requirement) throw new Error('Requirement not found for application');

  const doc = await Document.create({
    application: applicationId,
    requirementKey,
    label: requirement.label,
    storageType: 'cloudinary',
    storageUrl: metadata.secure_url,
    cloudinaryId: metadata.public_id,
    mimeType: metadata.resource_type === 'raw' ? metadata.format : metadata.format,
    sizeBytes: metadata.bytes,
    pages: metadata.pages,
    uploadedBy: userId,
  });
  application.documents.push(doc._id);
  await application.save();
  return validateDocument(doc._id);
};

export const createFromLocal = async ({ applicationId, requirementKey, userId, file }) => {
  const application = await Application.findById(applicationId);
  if (!application) throw new Error('Application not found');
  const requirement = findRequirement(application, requirementKey);
  if (!requirement) throw new Error('Requirement not found for application');
  const storageUrl = buildLocalUrl(file.path);
  const doc = await Document.create({
    application: applicationId,
    requirementKey,
    label: requirement.label,
    storageType: 'local',
    storageUrl,
    mimeType: file.mimetype,
    sizeBytes: file.size,
    uploadedBy: userId,
  });
  application.documents.push(doc._id);
  await application.save();
  return validateDocument(doc._id, file.path);
};

export const validateDocument = async (documentId, localPathOverride) => {
  const doc = await Document.findById(documentId).populate('application');
  if (!doc) throw new Error('Document not found');
  const requirement = findRequirement(doc.application, doc.requirementKey);
  const errors = [];

  if (requirement?.fileTypes?.length) {
    const mimeOk = requirement.fileTypes.some((type) =>
      doc.mimeType?.toLowerCase().includes(type.toLowerCase()),
    );
    if (!mimeOk) errors.push('File type not allowed');
  }

  if (requirement?.maxSizeBytes && doc.sizeBytes > requirement.maxSizeBytes) {
    errors.push('File too large');
  }

  // Basic PDF page count check
  let pdfPages = doc.pages;
  try {
    if (!pdfPages && doc.mimeType?.includes('pdf')) {
      const filePath = localPathOverride || path.join(process.cwd(), doc.storageUrl.replace('/uploads', 'uploads'));
      const buffer = await fs.readFile(filePath);
      const parsed = await pdfParse(buffer);
      pdfPages = parsed.numpages;
    }
  } catch (err) {
    errors.push('Unable to read PDF');
  }

  if (requirement?.minPages && pdfPages && pdfPages < requirement.minPages) {
    errors.push('Document has insufficient pages');
  }

  // Simple heuristic regex checks
  if (doc.requirementKey.toLowerCase().includes('pan') && doc.storageType === 'cloudinary') {
    // TODO: OCR stub; keep as heuristic placeholder
  }
  if (doc.requirementKey.toLowerCase().includes('pan') && !matchesPan(doc.storageUrl)) {
    // not a real PAN check but keeps placeholder
  }
  if (doc.requirementKey.toLowerCase().includes('gst') && doc.storageType === 'cloudinary') {
    // TODO: add OCR for GSTIN
  }
  const valid = errors.length === 0;
  doc.validationResult = { valid, errors, checkedAt: new Date() };
  doc.status = valid ? 'validated' : 'rejected';
  await doc.save();
  return doc;
};

export const staffValidate = async ({ documentId, status, reason }) => {
  const doc = await Document.findById(documentId);
  if (!doc) throw new Error('Document not found');
  doc.status = status === 'validated' ? 'validated' : 'rejected';
  doc.staffNotes = reason;
  await doc.save();
  return doc;
};

