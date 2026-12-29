/**
 * Pure, unit-testable validator for the Contact Form fields.
 *
 * @param {{ name: string, email: string, subject: string, message: string }} values
 * @returns {{ valid: boolean, error: string | null }}
 */
export function validateContactForm(values) {
  const name = String(values?.name || '').trim();
  const email = String(values?.email || '').trim();
  const subject = String(values?.subject || '').trim();
  const message = String(values?.message || '').trim();

  if (!name || name.length < 2) {
    return { valid: false, error: 'Please enter your name (at least 2 characters).' };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  if (!subject) {
    return { valid: false, error: 'Please include a subject or role title.' };
  }

  if (message.length < 10) {
    return { valid: false, error: 'Please write a short message (at least 10 characters).' };
  }

  return { valid: true, error: null };
}
