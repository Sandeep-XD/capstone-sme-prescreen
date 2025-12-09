import {
  createApplication,
  getApplicationWithDocuments,
  submitApplication,
  evaluateApplication,
  listApplications,
  setDecision,
} from '../services/application.service.js';

export const createApplicationController = async (req, res, next) => {
  try {
    const application = await createApplication({
      applicantId: req.user.id,
      smeInput: req.body.sme,
      loanType: req.body.loanType,
      amount: req.body.amount,
      businessType: req.body.sme.businessType,
    });
    res.status(201).json({ success: true, data: application });
  } catch (err) {
    if (!err.status && err.message?.includes('requirements')) {
      err.status = 404;
    }
    next(err);
  }
};

export const getApplicationController = async (req, res, next) => {
  try {
    const app = await getApplicationWithDocuments(req.params.id);
    res.json({ success: true, data: app });
  } catch (err) {
    next(err);
  }
};

export const submitApplicationController = async (req, res, next) => {
  try {
    const result = await submitApplication(req.params.id);
    res.json({ success: true, data: result });
  } catch (err) {
    if (err.status === 400) {
      res.status(400).json({ success: false, missing: err.details?.missing || [], invalid: err.details?.invalid || [] });
    } else {
      next(err);
    }
  }
};

export const previewSubmitController = async (req, res, next) => {
  try {
    const { missing, invalid } = await evaluateApplication(req.params.id);
    res.json({ success: true, data: { missing, invalid } });
  } catch (err) {
    next(err);
  }
};

export const listApplicationsController = async (_req, res, next) => {
  try {
    const applications = await listApplications();
    res.json({ success: true, data: applications });
  } catch (err) {
    next(err);
  }
};

export const decisionController = async (req, res, next) => {
  try {
    const app = await setDecision({
      applicationId: req.params.id,
      decidedBy: req.user.id,
      status: req.body.status,
      reason: req.body.reason,
    });
    res.json({ success: true, data: app });
  } catch (err) {
    next(err);
  }
};

