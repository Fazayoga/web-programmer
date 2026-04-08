/**
 * Client-side form validation helpers
 */

export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPassword(password, minLength = 6) {
  if (!password || typeof password !== 'string') return false;
  return password.length >= minLength;
}

export function validateLoginForm({ email, password }) {
  const errors = {};

  if (!email || email.trim() === '') {
    errors.email = 'Email wajib diisi.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Format email tidak valid.';
  }

  if (!password || password.trim() === '') {
    errors.password = 'Password wajib diisi.';
  } else if (!isValidPassword(password)) {
    errors.password = 'Password minimal 6 karakter.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
