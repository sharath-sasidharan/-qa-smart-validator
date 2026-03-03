/**
 * Email validator for QA automation.
 * Validates standard email format. Supports gmail.com, outlook.com, yahoo.com,
 * and custom domains (e.g. example.com). Rejects empty, null, and invalid formats.
 * @module validators/emailValidator
 */

import { ValidationError } from '../utils/ValidationError.js';
import { assertString, assertNonEmpty } from '../utils/assertions.js';

/** Standard email format: local@domain.tld (supports common and custom domains) */
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Validates an email address.
 * @param {string} email - The email string to validate.
 * @returns {{ valid: true, message: string }} Success result with message.
 * @throws {ValidationError} If email is empty, null, not a string, or invalid format.
 * @example
 * validateEmail('user@gmail.com');   // { valid: true, message: 'Valid email' }
 * validateEmail('admin@example.com'); // { valid: true, message: 'Valid email' }
 * validateEmail('');   // throws ValidationError: Email cannot be empty
 * validateEmail(null); // throws ValidationError: Email is required
 */
export function validateEmail(email) {
  const trimmed = assertString(email, 'Email');
  assertNonEmpty(trimmed, 'Email');

  if (!EMAIL_REGEX.test(trimmed)) {
    throw new ValidationError(`Invalid email format: "${trimmed}"`, {
      code: 'EMAIL_INVALID',
      field: 'email',
    });
  }

  return { valid: true, message: 'Valid email' };
}

export { EMAIL_REGEX };
