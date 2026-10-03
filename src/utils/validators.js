/**
 * Validates an email address format
 */
export const isValidEmail = (email) => {
  if (!email) return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
};

/**
 * Validates a US/International phone number (min 10 digits)
 */
export const isValidPhone = (phone) => {
  if (!phone) return false;
  const cleanPhone = phone.replace(/[\s\-\(\)\+]/g, '');
  return cleanPhone.length >= 10 && cleanPhone.length <= 15 && /^\d+$/.test(cleanPhone);
};

/**
 * Validates standard 5-digit US ZIP code or alphanumeric postal code
 */
export const isValidZip = (zip) => {
  if (!zip) return false;
  const cleanZip = zip.trim();
  // 5 digits or 5+4 format, or international alphanumeric (3 to 10 chars)
  return /^[a-zA-Z0-9\s\-]{3,10}$/.test(cleanZip);
};

/**
 * Form validator helper for checkout shipping details
 */
export const validateCheckoutForm = (formData) => {
  const errors = {};

  if (!formData.fullName || formData.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required (minimum 2 characters)';
  }

  if (!formData.email || !isValidEmail(formData.email)) {
    errors.email = 'Please provide a valid email address';
  }

  if (!formData.phone || !isValidPhone(formData.phone)) {
    errors.phone = 'Please provide a valid phone number (at least 10 digits)';
  }

  if (!formData.address || formData.address.trim().length < 5) {
    errors.address = 'Street address is required (at least 5 characters)';
  }

  if (!formData.city || formData.city.trim().length < 2) {
    errors.city = 'City is required';
  }

  if (!formData.state || formData.state.trim().length < 2) {
    errors.state = 'State / Province is required';
  }

  if (!formData.zipCode || !isValidZip(formData.zipCode)) {
    errors.zipCode = 'Valid ZIP / Postal code is required';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
};
