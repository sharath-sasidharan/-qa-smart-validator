/**
 * String validator for QA automation.
 * Ensures value is a string and enforces optional min/max length (after trim).
 * @module validators/stringValidator
 */

import { ValidationError } from '../utils/ValidationError.js';
import {
  assertString,
  assertNonNegativeNumber,
} from '../utils/assertions.js';

/**
 * Validates a string value with optional length constraints.
 * Value is trimmed before length checks. Throws controlled ValidationError for invalid input.
 * @param {*} value - The value to validate (must be a string).
 * @param {number} [minLength] - Minimum length (inclusive). Omit for no minimum.
 * @param {number} [maxLength] - Maximum length (inclusive). Omit for no maximum.
 * @returns {{ valid: true, value: string }} Success result with trimmed value.
 * @throws {ValidationError} If value is null/undefined, not a string, or fails length validation.
 * @example
 * validateString('hello', 1, 10);  // { valid: true, value: 'hello' }
 * validateString(123);             // throws ValidationError: Value must be a string, got number
 */
export function validateString(value, minLength, maxLength) {
  const trimmed = assertString(value, 'Value');

  if (minLength !== undefined && minLength !== null) {
    const min = assertNonNegativeNumber(minLength, 'minLength');
    if (trimmed.length < min) {
      throw new ValidationError(
        `String length ${trimmed.length} is less than minimum ${min}`,
        { code: 'STRING_TOO_SHORT', field: 'value' }
      );
    }
  }

  if (maxLength !== undefined && maxLength !== null) {
    const max = assertNonNegativeNumber(maxLength, 'maxLength');
    if (trimmed.length > max) {
      throw new ValidationError(
        `String length ${trimmed.length} exceeds maximum ${max}`,
        { code: 'STRING_TOO_LONG', field: 'value' }
      );
    }
  }

  if (
    minLength != null &&
    maxLength != null &&
    Number(minLength) > Number(maxLength)
  ) {
    throw new ValidationError('minLength cannot be greater than maxLength', {
      code: 'INVALID_PARAMETER',
    });
  }

  return { valid: true, value: trimmed };
}
