/**
 * Custom error for validation failures. Use in try/catch to distinguish
 * validation errors and assert on stable `code` / `field`.
 * @extends Error
 */
export class ValidationError extends Error {
  /**
   * @param {string} message - Human-readable error message.
   * @param {Object} [options] - Optional config.
   * @param {string} [options.code] - Machine-readable code (e.g. 'EMAIL_INVALID').
   * @param {string} [options.field] - Field name for form/API context.
   */
  constructor(message, options = {}) {
    super(message);
    this.name = 'ValidationError';
    this.code = options.code ?? 'VALIDATION_ERROR';
    this.field = options.field;
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}
