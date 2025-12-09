import { body, validationResult, param } from 'express-validator';

export const validate = (validations) => async (req, res, next) => {
  await Promise.all(validations.map((validation) => validation.run(req)));
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  return res.status(400).json({ success: false, error: { message: 'Validation failed', details: errors.array() } });
};

export const registerValidator = validate([
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('name').optional().isString(),
  body('role').optional().isIn(['applicant', 'staff', 'admin']),
]);

export const loginValidator = validate([body('email').isEmail(), body('password').notEmpty()]);

export const createApplicationValidator = validate([
  body('sme.name').notEmpty(),
  body('sme.businessType').notEmpty(),
  body('loanType').notEmpty(),
  body('amount').isNumeric().optional(),
]);

export const applicationIdParamValidator = validate([param('id').isMongoId()]);

