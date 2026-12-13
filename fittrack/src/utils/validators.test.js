import { describe, it, expect } from 'vitest';
import { validateEmail, validateReminderText } from './validators';

describe('validators', () => {
  it('rejects an empty email', () => {
    expect(validateEmail('')).toBe('Email is required.');
  });

  it('rejects an invalid email', () => {
    expect(validateEmail('not-an-email')).toBe('Enter a valid email address.');
  });

  it('accepts a valid email', () => {
    expect(validateEmail('user@example.com')).toBe('');
  });

  it('rejects reminder text that is too short', () => {
    expect(validateReminderText('ab')).not.toBe('');
  });

  it('accepts valid reminder text', () => {
    expect(validateReminderText('Drink water')).toBe('');
  });
});