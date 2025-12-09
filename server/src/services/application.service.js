import Application from '../models/application.model.js';
import SME from '../models/sme.model.js';
import Document from '../models/document.model.js';
import { findRequirementSet } from './requirement.service.js';

/**
 * Creates a new draft application and resolves requirement set.
 */
export const createApplication = async ({ applicantId, smeInput, loanType, amount, businessType }) => {
  const requirementSet = await findRequirementSet({ loanType, businessType });
  const sme = await SME.create({ ...smeInput, owner: applicantId });
  const application = await Application.create({
    applicant: applicantId,
    sme: sme._id,
    loanType,
    amount,
    businessType,
    requiredDocsVersion: requirementSet.version,
    requirementsSnapshot: requirementSet.requirements,
  });
  return application;
};

export const getApplicationWithDocuments = async (id) =>
  Application.findById(id)
    .populate('sme')
    .populate('documents')
    .lean();

/**
 * Checks mandatory docs and validation status. Returns { missing, invalid }.
 */
export const evaluateApplication = async (applicationId) => {
  const application = await Application.findById(applicationId).populate('documents');
  if (!application) throw new Error('Application not found');
  const requirements = application.requirementsSnapshot || [];
  const docsByKey = {};
  application.documents.forEach((doc) => {
    docsByKey[doc.requirementKey] = doc;
  });

  const missing = [];
  const invalid = [];
  requirements.forEach((req) => {
    const doc = docsByKey[req.key];
    if (!doc && req.mandatory) {
      missing.push(req.key);
      return;
    }
    if (doc && doc.status !== 'validated') {
      invalid.push(req.key);
    }
  });

  return { application, missing, invalid };
};

export const submitApplication = async (applicationId) => {
  const { application, missing, invalid } = await evaluateApplication(applicationId);
  if (missing.length || invalid.length) {
    const err = new Error('Validation incomplete');
    err.status = 400;
    err.details = { missing, invalid };
    throw err;
  }
  application.status = 'pre-screen-passed';
  await application.save();
  return application;
};

export const listApplications = async () =>
  Application.find().populate('sme').populate('documents').sort({ createdAt: -1 });

export const setDecision = async ({ applicationId, decidedBy, status, reason }) => {
  const app = await Application.findById(applicationId);
  if (!app) throw new Error('Application not found');
  app.decision = { status, reason, decidedBy };
  await app.save();
  return app;
};

