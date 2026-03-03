/**
 * Example usage of qa-smart-validator.
 * Run from project root (after npm install): node example.js
 */

import { validateEmail, safeValidate } from 'qa-smart-validator';

const result = safeValidate(() => validateEmail('test@gmail.com'));

console.log(result);
// Success: { valid: true, data: { valid: true, message: 'Valid email' } }
// Failure: { valid: false, error: '...' }
