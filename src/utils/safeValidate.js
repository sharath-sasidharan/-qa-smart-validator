/**
 * Safe validation wrapper for QA automation.
 * Wraps a synchronous function in try/catch so execution never throws.
 * @module utils/safeValidate
 */

/**
 * Runs a synchronous validation (or any sync function) and returns a result object.
 * Never throws; use in automation when you want a stable result shape instead of exceptions.
 * @param {() => *} fn - Synchronous function to run (e.g. () => validateEmail(value)). No arguments.
 * @returns {{ valid: true, data: * } | { valid: false, error: string, code?: string }} Success: `{ valid: true, data }`. Failure: `{ valid: false, error, code? }` (code from ValidationError if present).
 * @example
 * safeValidate(() => validateEmail('user@gmail.com'));
 * // { valid: true, data: { valid: true, message: 'Valid email' } }
 *
 * safeValidate(() => validateEmail(''));
 * // { valid: false, error: 'Email cannot be empty', code: 'EMPTY' }
 */
export function safeValidate(fn) {
  if (typeof fn !== 'function') {
    return { valid: false, error: 'safeValidate requires a function' };
  }
  try {
    const data = fn();
    return { valid: true, data };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const result = { valid: false, error: message };
    if (err?.code) result.code = err.code;
    return result;
  }
}
