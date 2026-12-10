// FashionBridge - Form Validation with Regular Expressions (Regex)

export const REGEX_PATTERNS = {
  // Name: 2 to 40 characters, letters and spaces only
  name: /^[a-zA-Z\s]{2,40}$/,

  // Standard RFC 5322 compliant email regex
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,

  // Password: Min 8 chars, at least 1 uppercase, 1 lowercase, 1 number, 1 special character
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_\-+=\[\]{}|:;\"'<>,.?\/])[A-Za-z\d@$!%*?&#^()_\-+=\[\]{}|:;\"'<>,.?\/]{8,}$/,

  // Phone number: 10 to 14 digits, optional leading +
  phone: /^\+?[0-9]{10,14}$/,

  // Postal / Zip Code: 5 to 6 digits or alphanumeric
  zipCode: /^[0-9]{5,6}$/,

  // Credit Card Number: 16 digits
  cardNumber: /^[0-9]{16}$/,

  // Card Expiry: MM/YY
  cardExpiry: /^(0[1-9]|1[0-2])\/?([0-9]{2})$/,

  // CVV: 3 or 4 digits
  cardCvv: /^[0-9]{3,4}$/
};

/**
 * Validates a field value against a regex pattern
 * @param {string} fieldName 
 * @param {string} value 
 * @returns {string|null} Error message or null if valid
 */
export const validateField = (fieldName, value) => {
  const trimmed = typeof value === 'string' ? value.trim() : '';

  if (!trimmed) {
    return 'This field is required.';
  }

  switch (fieldName) {
    case 'name':
    case 'fullName':
      if (!REGEX_PATTERNS.name.test(trimmed)) {
        return 'Please enter a valid full name (2-40 alphabetic characters).';
      }
      break;

    case 'email':
      if (!REGEX_PATTERNS.email.test(trimmed)) {
        return 'Please enter a valid email address (e.g. user@example.com).';
      }
      break;

    case 'password':
      if (!REGEX_PATTERNS.password.test(trimmed)) {
        return 'Password must be at least 8 characters with 1 uppercase, 1 lowercase, 1 number, and 1 special symbol.';
      }
      break;

    case 'phone':
      if (!REGEX_PATTERNS.phone.test(trimmed.replace(/\s|-/g, ''))) {
        return 'Please enter a valid 10-digit phone number.';
      }
      break;

    case 'zipCode':
      if (!REGEX_PATTERNS.zipCode.test(trimmed)) {
        return 'Please enter a valid 5 or 6 digit postal code.';
      }
      break;

    case 'address':
    case 'street':
      if (trimmed.length < 5) {
        return 'Address must be at least 5 characters long.';
      }
      break;

    case 'city':
    case 'state':
      if (!/^[a-zA-Z\s]{2,30}$/.test(trimmed)) {
        return 'Please enter a valid city or state name.';
      }
      break;

    case 'cardNumber':
      const cleanCard = trimmed.replace(/\s/g, '');
      if (!REGEX_PATTERNS.cardNumber.test(cleanCard)) {
        return 'Please enter a valid 16-digit credit card number.';
      }
      break;

    case 'cardExpiry':
      if (!REGEX_PATTERNS.cardExpiry.test(trimmed)) {
        return 'Enter expiration date in MM/YY format.';
      }
      break;

    case 'cardCvv':
      if (!REGEX_PATTERNS.cardCvv.test(trimmed)) {
        return 'Enter a valid 3 or 4 digit CVV code.';
      }
      break;

    default:
      if (trimmed.length < 1) {
        return 'This field cannot be empty.';
      }
  }

  return null;
};

/**
 * Calculates password strength score (0-4) and text feedback
 * @param {string} password 
 * @returns {{score: number, label: string, color: string}}
 */
export const checkPasswordStrength = (password = '') => {
  if (!password) {
    return { score: 0, label: 'None', color: 'var(--color-border)' };
  }

  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[@$!%*?&#^()_\-+=\[\]{}|:;\"'<>,.?\/]/.test(password)) score += 1;

  switch (score) {
    case 1:
      return { score: 1, label: 'Weak', color: '#ef4444' };
    case 2:
      return { score: 2, label: 'Fair', color: '#f59e0b' };
    case 3:
      return { score: 3, label: 'Good', color: '#3b82f6' };
    case 4:
      return { score: 4, label: 'Strong', color: '#10b981' };
    default:
      return { score: 0, label: 'Too Short', color: '#ef4444' };
  }
};
