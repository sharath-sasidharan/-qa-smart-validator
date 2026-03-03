/**
 * Tests for string validator.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { validateString } from '../src/validators/stringValidator.js';
import { ValidationError } from '../src/utils/ValidationError.js';

describe('validateString', () => {
  it('returns valid result with trimmed value', () => {
    assert.deepStrictEqual(validateString('hello'), { valid: true, value: 'hello' });
    assert.deepStrictEqual(validateString('  world  '), { valid: true, value: 'world' });
  });

  it('respects minLength and maxLength', () => {
    assert.deepStrictEqual(validateString('hello', 1, 10), {
      valid: true,
      value: 'hello',
    });
    assert.deepStrictEqual(validateString('ab', 2, 5), { valid: true, value: 'ab' });
  });

  it('throws ValidationError for null/undefined', () => {
    assert.throws(() => validateString(null), ValidationError);
    assert.throws(() => validateString(undefined), ValidationError);
  });

  it('throws ValidationError for non-string', () => {
    assert.throws(() => validateString(123), ValidationError);
    assert.throws(() => validateString([]), ValidationError);
  });

  it('throws ValidationError when length < minLength', () => {
    assert.throws(() => validateString('hi', 5), ValidationError);
  });

  it('throws ValidationError when length > maxLength', () => {
    assert.throws(() => validateString('hello world', 1, 5), ValidationError);
  });

  it('throws ValidationError when minLength > maxLength', () => {
    assert.throws(() => validateString('hello', 10, 3), ValidationError);
  });

  it('throws ValidationError for invalid minLength/maxLength (negative, NaN)', () => {
    assert.throws(() => validateString('x', -1), ValidationError);
    assert.throws(() => validateString('x', 'bad'), ValidationError);
  });
});
