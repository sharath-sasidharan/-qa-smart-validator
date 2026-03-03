/**
 * qa-smart-validator – Reusable validation library for QA automation.
 * @module qa-smart-validator
 */

export { validateEmail, EMAIL_REGEX } from './validators/emailValidator.js';
export { validateString } from './validators/stringValidator.js';
export {
  validatePhone,
  DIGITS_ONLY,
  PHONE_MIN_LENGTH,
  PHONE_MAX_LENGTH,
} from './validators/phoneValidator.js';
export { safeValidate } from './utils/safeValidate.js';
export { ValidationError } from './utils/ValidationError.js';
