import { findRequirementSet, listRequirementSets } from '../services/requirement.service.js';

export const resolveRequirements = async (req, res, next) => {
  try {
    const set = await findRequirementSet({
      loanType: req.query.loanType,
      businessType: req.query.businessType,
    });
    res.json({ success: true, data: set });
  } catch (err) {
    err.status = 404;
    next(err);
  }
};

export const listRequirements = async (_req, res, next) => {
  try {
    const sets = await listRequirementSets();
    res.json({ success: true, data: sets });
  } catch (err) {
    next(err);
  }
};

