const { isValidEmail, isValidPassword, validateLoginForm } = require('../src/utils/validators');

describe('Email Validation', () => {
  test('valid emails pass', () => {
    expect(isValidEmail('test@example.com')).toBe(true);
    expect(isValidEmail('demo@example.com')).toBe(true);
    expect(isValidEmail('user.name+tag@domain.co')).toBe(true);
  });

  test('invalid emails fail', () => {
    expect(isValidEmail('notanemail')).toBe(false);
    expect(isValidEmail('missing@')).toBe(false);
    expect(isValidEmail('@nodomain.com')).toBe(false);
    expect(isValidEmail('')).toBe(false);
    expect(isValidEmail(null)).toBe(false);
    expect(isValidEmail(undefined)).toBe(false);
  });
});

describe('Password Validation', () => {
  test('valid passwords pass', () => {
    expect(isValidPassword('password123')).toBe(true);
    expect(isValidPassword('123456')).toBe(true);
  });

  test('short or empty passwords fail', () => {
    expect(isValidPassword('12345')).toBe(false);
    expect(isValidPassword('')).toBe(false);
    expect(isValidPassword(null)).toBe(false);
  });

  test('custom minimum length works', () => {
    expect(isValidPassword('abc', 3)).toBe(true);
    expect(isValidPassword('ab', 3)).toBe(false);
  });
});

describe('Login Form Validation', () => {
  test('valid form passes', () => {
    const result = validateLoginForm({ email: 'demo@example.com', password: 'password123' });
    expect(result.valid).toBe(true);
    expect(Object.keys(result.errors).length).toBe(0);
  });

  test('empty email returns error', () => {
    const result = validateLoginForm({ email: '', password: 'password123' });
    expect(result.valid).toBe(false);
    expect(result.errors.email).toBeDefined();
  });

  test('invalid email format returns error', () => {
    const result = validateLoginForm({ email: 'bademail', password: 'password123' });
    expect(result.valid).toBe(false);
    expect(result.errors.email).toMatch(/valid email/i);
  });

  test('empty password returns error', () => {
    const result = validateLoginForm({ email: 'demo@example.com', password: '' });
    expect(result.valid).toBe(false);
    expect(result.errors.password).toBeDefined();
  });

  test('short password returns error', () => {
    const result = validateLoginForm({ email: 'demo@example.com', password: '123' });
    expect(result.valid).toBe(false);
    expect(result.errors.password).toMatch(/6 characters/i);
  });

  test('both fields empty returns two errors', () => {
    const result = validateLoginForm({ email: '', password: '' });
    expect(result.valid).toBe(false);
    expect(result.errors.email).toBeDefined();
    expect(result.errors.password).toBeDefined();
  });
});
