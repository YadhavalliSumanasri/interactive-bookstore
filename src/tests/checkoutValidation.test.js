import { describe, it, expect } from 'vitest';
import { validateCheckoutForm, isValidEmail, isValidPhone, isValidZip } from '../utils/validators';

describe('Checkout Form Validation Logic', () => {
  it('validates email addresses correctly', () => {
    expect(isValidEmail('jane@example.com')).toBe(true);
    expect(isValidEmail('invalid-email')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });

  it('validates phone numbers correctly', () => {
    expect(isValidPhone('(555) 123-4567')).toBe(true);
    expect(isValidPhone('5551234567')).toBe(true);
    expect(isValidPhone('123')).toBe(false);
    expect(isValidPhone('')).toBe(false);
  });

  it('validates postal/ZIP codes correctly', () => {
    expect(isValidZip('90210')).toBe(true);
    expect(isValidZip('WC2H 0BB')).toBe(true);
    expect(isValidZip('')).toBe(false);
  });

  it('returns errors for empty required checkout fields', () => {
    const emptyForm = {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
    };

    const { isValid, errors } = validateCheckoutForm(emptyForm);
    expect(isValid).toBe(false);
    expect(errors.fullName).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.address).toBeDefined();
    expect(errors.city).toBeDefined();
    expect(errors.zipCode).toBeDefined();
  });

  it('validates complete and correct shipping information', () => {
    const validForm = {
      fullName: 'Jane Austen',
      email: 'jane@example.com',
      phone: '555-123-4567',
      address: '42 Charing Cross Road',
      city: 'London',
      state: 'Greater London',
      zipCode: 'WC2H 0BB',
    };

    const { isValid, errors } = validateCheckoutForm(validForm);
    expect(isValid).toBe(true);
    expect(Object.keys(errors)).toHaveLength(0);
  });
});
