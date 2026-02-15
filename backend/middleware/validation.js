import { body, validationResult } from 'express-validator';

export const validateAuth = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('name').trim().notEmpty().if(() => true),
];

export const validateAnalysis = [
  body('text')
    .optional()
    .trim()
    .isLength({ min: 10 })
    .withMessage('Text must be at least 10 characters'),
  body('url')
    .optional()
    .isURL()
    .withMessage('Must be a valid URL'),
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation errors',
      errors: errors.array(),
    });
  }
  next();
};
