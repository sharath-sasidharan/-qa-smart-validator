/**
 * Phone validator for QA automation.
 * Accepts only digits; length must be between 10 and 15 (inclusive).
 * Rejects empty, null, non-string, non-digits, and out-of-range length.
 * @module validators/phoneValidator
 */

import { ValidationError } from '../utils/ValidationError.js';
import { assertString, assertNonEmpty } from '../utils/assertions.js';

/** Digits only (for phone validation) */
const DIGITS_ONLY = /^\d+$/;

/** Phone length bounds (inclusive) */
const PHONE_MIN_LENGTH = 10;
const PHONE_MAX_LENGTH = 15;

/**
 * Validates a phone number (digits only, 10–15 characters).
 * @param {string} phone - The phone string to validate.
 * @returns {{ valid: true, value: string }} Success result with digit string.
 * @throws {ValidationError} If phone is empty, null, non-string, contains non-digits, or length out of range.
 * @example
 * validatePhone('1234567890');  // { valid: true, value: '1234567890' }
 * validatePhone('123');        // throws ValidationError: Phone length 3 is less than minimum 10
 */
export function validatePhone(phone) {
  const trimmed = assertString(phone, 'Phone');
  assertNonEmpty(trimmed, 'Phone');

  if (!DIGITS_ONLY.test(trimmed)) {
    throw new ValidationError('Phone must contain only digits', {
      code: 'PHONE_INVALID',
      field: 'phone',
    });
  }

  if (trimmed.length < PHONE_MIN_LENGTH) {
    throw new ValidationError(
      `Phone length ${trimmed.length} is less than minimum ${PHONE_MIN_LENGTH}`,
      { code: 'PHONE_TOO_SHORT', field: 'phone' }
    );
  }

  if (trimmed.length > PHONE_MAX_LENGTH) {
    throw new ValidationError(
      `Phone length ${trimmed.length} exceeds maximum ${PHONE_MAX_LENGTH}`,
      { code: 'PHONE_TOO_LONG', field: 'phone' }
    );
  }

  return { valid: true, value: trimmed };
}

export { DIGITS_ONLY, PHONE_MIN_LENGTH, PHONE_MAX_LENGTH };
