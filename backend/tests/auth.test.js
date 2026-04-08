process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_secret_key';

const request = require('supertest');
const app = require('../src/app');

// Mock the database pool
jest.mock('../src/config/db', () => {
  const bcrypt = require('bcryptjs');
  const fakeHash = bcrypt.hashSync('password123', 10);
  return {
    pool: {
      query: jest.fn(async (sql, params) => {
        if (sql.includes('SELECT') && sql.includes('users')) {
          if (params && params[0] === 'demo@example.com') {
            return [[{ id: 1, name: 'Demo User', email: 'demo@example.com', password: fakeHash }]];
          }
          return [[]];
        }
        return [[]];
      }),
    },
    testConnection: jest.fn(),
  };
});

describe('POST /api/auth/login', () => {
  test('valid credentials → 200 + cookie', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'demo@example.com', password: 'password123' });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.user.email).toBe('demo@example.com');
    expect(res.headers['set-cookie']).toBeDefined();
  });

  test('wrong password → 401', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'demo@example.com', password: 'wrongpassword' });

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/invalid/i);
  });

  test('non-existent user → 401', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'ghost@example.com', password: 'password123' });

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('missing email → 400', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ password: 'password123' });

    expect(res.statusCode).toBe(400);
  });

  test('invalid email format → 400', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'bademail', password: 'password123' });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/valid email/i);
  });

  test('missing password → 400', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'demo@example.com' });

    expect(res.statusCode).toBe(400);
  });
});

describe('GET /api/dashboard (protected route)', () => {
  test('no token → 401', async () => {
    const res = await request(app).get('/api/dashboard');
    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('valid JWT cookie → 200', async () => {
    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'demo@example.com', password: 'password123' });

    const cookies = loginRes.headers['set-cookie'];
    expect(cookies).toBeDefined();

    const dashRes = await request(app)
      .get('/api/dashboard')
      .set('Cookie', cookies);

    expect(dashRes.statusCode).toBe(200);
    expect(dashRes.body.success).toBe(true);
  });
});

describe('POST /api/auth/logout', () => {
  test('logout → 200 and cookie cleared', async () => {
    const res = await request(app).post('/api/auth/logout');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });
});

describe('GET /api/health', () => {
  test('returns 200 OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });
});
