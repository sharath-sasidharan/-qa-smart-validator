/**
 * Tests for main package exports and integration.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  validateEmail,
  validateString,
  validatePhone,
  safeValidate,
  ValidationError,
  EMAIL_REGEX,
  DIGITS_ONLY,
  PHONE_MIN_LENGTH,
  PHONE_MAX_LENGTH,
} from '../src/index.js';

describe('index exports', () => {
  it('exports all validators and safeValidate', () => {
    assert.strictEqual(typeof validateEmail, 'function');
    assert.strictEqual(typeof validateString, 'function');
    assert.strictEqual(typeof validatePhone, 'function');
    assert.strictEqual(typeof safeValidate, 'function');
  });

  it('exports ValidationError', () => {
    assert.strictEqual(ValidationError.name, 'ValidationError');
  });

  it('exports constants', () => {
    assert.ok(EMAIL_REGEX instanceof RegExp);
    assert.ok(DIGITS_ONLY instanceof RegExp);
    assert.strictEqual(PHONE_MIN_LENGTH, 10);
    assert.strictEqual(PHONE_MAX_LENGTH, 15);
  });

  it('validators work when used from index', () => {
    assert.deepStrictEqual(validateEmail('a@b.co'), { valid: true, message: 'Valid email' });
    assert.deepStrictEqual(validateString('hi', 1, 10), { valid: true, value: 'hi' });
    assert.deepStrictEqual(validatePhone('1234567890'), { valid: true, value: '1234567890' });
    const wrapped = safeValidate(() => validateEmail('a@b.co'));
    assert.strictEqual(wrapped.valid, true);
  });
});
