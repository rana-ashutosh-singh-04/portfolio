import { describe, expect, it } from 'vitest';
import { validateContactForm } from '../formValidator.js';

describe('validateContactForm', () => {
  it('accepts a valid contact submission', () => {
    const res = validateContactForm({
      name: 'Priya Sharma',
      email: 'priya@company.com',
      subject: 'SWE Intern Role',
      message: 'We would love to schedule a technical interview.'
    });
    expect(res).toEqual({ valid: true, error: null });
  });

  it('rejects short names', () => {
    const res = validateContactForm({
      name: 'A',
      email: 'priya@company.com',
      subject: 'Role',
      message: 'Valid long message here.'
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain('name');
  });

  it('rejects invalid emails', () => {
    const res = validateContactForm({
      name: 'Priya',
      email: 'not-an-email',
      subject: 'Role',
      message: 'Valid long message here.'
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain('email');
  });

  it('rejects missing subjects', () => {
    const res = validateContactForm({
      name: 'Priya',
      email: 'priya@company.com',
      subject: '   ',
      message: 'Valid long message here.'
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain('subject');
  });

  it('rejects messages shorter than 10 characters', () => {
    const res = validateContactForm({
      name: 'Priya',
      email: 'priya@company.com',
      subject: 'SWE Role',
      message: 'Too short'
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain('10 characters');
  });
});
