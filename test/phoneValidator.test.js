/**
 * Tests for phone validator.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { validatePhone } from '../src/validators/phoneValidator.js';
import { ValidationError } from '../src/utils/ValidationError.js';

describe('validatePhone', () => {
  it('returns valid result for 10–15 digits', () => {
    assert.deepStrictEqual(validatePhone('1234567890'), {
      valid: true,
      value: '1234567890',
    });
    assert.deepStrictEqual(validatePhone('123456789012345'), {
      valid: true,
      value: '123456789012345',
    });
  });

  it('trims whitespace', () => {
    assert.deepStrictEqual(validatePhone('  1234567890  '), {
      valid: true,
      value: '1234567890',
    });
  });

  it('throws ValidationError for null/undefined', () => {
    assert.throws(() => validatePhone(null), ValidationError);
    assert.throws(() => validatePhone(undefined), ValidationError);
  });

  it('throws ValidationError for non-string', () => {
    assert.throws(() => validatePhone(1234567890), ValidationError);
  });

  it('throws ValidationError for empty string', () => {
    assert.throws(() => validatePhone(''), ValidationError);
    assert.throws(() => validatePhone('   '), ValidationError);
  });

  it('throws ValidationError for non-digits', () => {
    assert.throws(() => validatePhone('+1234567890'), ValidationError);
    assert.throws(() => validatePhone('12-345-6789'), ValidationError);
    assert.throws(() => validatePhone('123456789a'), ValidationError);
  });

  it('throws ValidationError for length < 10', () => {
    assert.throws(() => validatePhone('123'), ValidationError);
  });

  it('throws ValidationError for length > 15', () => {
    assert.throws(() => validatePhone('1234567890123456'), ValidationError);
  });

  it('sets code and field on ValidationError', () => {
    try {
      validatePhone('abc');
    } catch (e) {
      assert.strictEqual(e.code, 'PHONE_INVALID');
      assert.strictEqual(e.field, 'phone');
    }
  });
});
