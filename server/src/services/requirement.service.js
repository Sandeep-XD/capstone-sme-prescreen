import RequirementSet from '../models/requirement.model.js';

export const findRequirementSet = async ({ loanType, businessType }) => {
  const set = await RequirementSet.findOne({
    loanType,
    businessTypes: businessType,
  }).sort({ version: -1 });
  if (!set) {
    const err = new Error('No requirements found for selection');
    err.status = 404;
    throw err;
  }
  return set;
};

export const listRequirementSets = async () => RequirementSet.find();

