/**
 * Tests for email validator.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { validateEmail } from '../src/validators/emailValidator.js';
import { ValidationError } from '../src/utils/ValidationError.js';

describe('validateEmail', () => {
  it('returns valid result for correct emails', () => {
    assert.deepStrictEqual(validateEmail('user@gmail.com'), {
      valid: true,
      message: 'Valid email',
    });
    assert.deepStrictEqual(validateEmail('admin@outlook.com'), {
      valid: true,
      message: 'Valid email',
    });
    assert.deepStrictEqual(validateEmail('test@yahoo.com'), {
      valid: true,
      message: 'Valid email',
    });
    assert.deepStrictEqual(validateEmail('dev@example.com'), {
      valid: true,
      message: 'Valid email',
    });
    assert.deepStrictEqual(validateEmail('a@b.co'), {
      valid: true,
      message: 'Valid email',
    });
  });

  it('trims whitespace', () => {
    assert.deepStrictEqual(validateEmail('  user@gmail.com  '), {
      valid: true,
      message: 'Valid email',
    });
  });

  it('throws ValidationError for null/undefined', () => {
    assert.throws(() => validateEmail(null), ValidationError);
    assert.throws(() => validateEmail(undefined), ValidationError);
  });

  it('throws ValidationError for non-string', () => {
    assert.throws(() => validateEmail(123), ValidationError);
    assert.throws(() => validateEmail({}), ValidationError);
  });

  it('throws ValidationError for empty string', () => {
    assert.throws(() => validateEmail(''), ValidationError);
    assert.throws(() => validateEmail('   '), ValidationError);
  });

  it('throws ValidationError for invalid format', () => {
    assert.throws(() => validateEmail('not-an-email'), ValidationError);
    assert.throws(() => validateEmail('@nodomain.com'), ValidationError);
    assert.throws(() => validateEmail('missing@'), ValidationError);
  });

  it('sets code and field on ValidationError', () => {
    try {
      validateEmail('bad');
    } catch (e) {
      assert.strictEqual(e.code, 'EMAIL_INVALID');
      assert.strictEqual(e.field, 'email');
    }
  });
});
