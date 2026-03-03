/**
 * Shared assertion helpers for validators. Centralizes error type and messages.
 * @module utils/assertions
 */

import { ValidationError } from './ValidationError.js';

/**
 * Ensures value is a non-null, non-undefined string.
 * @param {*} value - Value to check.
 * @param {string} name - Name of the field (for error messages).
 * @returns {string} Trimmed string.
 * @throws {ValidationError}
 */
export function assertString(value, name = 'Value') {
  if (value === undefined || value === null) {
    throw new ValidationError(`${name} is required`, { code: 'REQUIRED' });
  }
  if (typeof value !== 'string') {
    throw new ValidationError(
      `${name} must be a string, got ${typeof value}`,
      { code: 'INVALID_TYPE' }
    );
  }
  return value.trim();
}

/**
 * Ensures a trimmed string is non-empty.
 * @param {string} trimmed - Already trimmed string.
 * @param {string} name - Field name for error message.
 * @throws {ValidationError}
 */
export function assertNonEmpty(trimmed, name = 'Value') {
  if (trimmed.length === 0) {
    throw new ValidationError(`${name} cannot be empty`, { code: 'EMPTY' });
  }
}

/**
 * Ensures a value is a valid non-negative number (for length constraints).
 * @param {*} value - Value to check.
 * @param {string} name - Parameter name for error message.
 * @returns {number}
 * @throws {ValidationError}
 */
export function assertNonNegativeNumber(value, name) {
  const num = Number(value);
  if (value === undefined || value === null || Number.isNaN(num) || num < 0) {
    throw new ValidationError(
      `${name} must be a non-negative number`,
      { code: 'INVALID_PARAMETER' }
    );
  }
  return num;
}
