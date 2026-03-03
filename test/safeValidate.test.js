/**
 * Tests for safeValidate utility.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { safeValidate } from '../src/utils/safeValidate.js';
import { validateEmail, validatePhone } from '../src/index.js';
import { ValidationError } from '../src/utils/ValidationError.js';

describe('safeValidate', () => {
  it('returns { valid: true, data } when fn succeeds', () => {
    const result = safeValidate(() => validateEmail('user@gmail.com'));
    assert.strictEqual(result.valid, true);
    assert.deepStrictEqual(result.data, { valid: true, message: 'Valid email' });
  });

  it('returns { valid: false, error } when fn throws', () => {
    const result = safeValidate(() => validateEmail(''));
    assert.strictEqual(result.valid, false);
    assert.strictEqual(result.error, 'Email cannot be empty');
  });

  it('includes code when ValidationError is thrown', () => {
    const result = safeValidate(() => validatePhone('123'));
    assert.strictEqual(result.valid, false);
    assert.strictEqual(result.error, 'Phone length 3 is less than minimum 10');
    assert.strictEqual(result.code, 'PHONE_TOO_SHORT');
  });

  it('handles non-function input', () => {
    const result = safeValidate('not a function');
    assert.strictEqual(result.valid, false);
    assert.strictEqual(result.error, 'safeValidate requires a function');
  });

  it('handles generic thrown Error', () => {
    const result = safeValidate(() => {
      throw new Error('Something broke');
    });
    assert.strictEqual(result.valid, false);
    assert.strictEqual(result.error, 'Something broke');
  });
});
