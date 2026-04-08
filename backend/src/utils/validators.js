function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

function isValidPassword(password, minLength = 6) {
  if (!password || typeof password !== 'string') return false;
  return password.length >= minLength;
}

function validateLoginForm({ email, password }) {
  const errors = {};
  if (!email || email.trim() === '') {
    errors.email = 'Email is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!password || password.trim() === '') {
    errors.password = 'Password is required.';
  } else if (!isValidPassword(password)) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

module.exports = { isValidEmail, isValidPassword, validateLoginForm };
