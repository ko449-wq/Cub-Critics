// Public account access requires exactly the Towson student domain.
process.env.ALLOWED_EMAIL_DOMAINS = 'students.towson.edu';

const request = require('supertest');
const app = require('../../app');
const { User } = require('../../models');
const { resetDb, closeAll, validRegistration, createUser, getSetCookie } = require('./helpers');

beforeEach(resetDb);
afterAll(closeAll);

const register = (email, username) =>
  request(app).post('/api/auth/register').send(validRegistration({ email, username }));

describe('Towson student accounts', () => {
  test.each([
    ['a.student@students.towson.edu', 'ok_one'],
    ['B.STUDENT@STUDENTS.TOWSON.EDU', 'ok_two'],
  ])('accepts %s and permits login', async (email, username) => {
    const res = await register(email, username);
    expect(res.status).toBe(201);
    const login = await request(app).post('/api/auth/login').send({ email, password: 'Passw0rd1' });
    expect(login.status).toBe(200);
  });

  test.each([
    'someone@gmail.com',
    'someone@towson.edu',
    'someone@evilstudents.towson.edu',
    'someone@students.towson.edu.evil.com',
    'someone@sub.students.towson.edu',
    'someone@towson.com',
    'students.towson.edu@gmail.com',
  ])('rejects registration with %s', async (email) => {
    const res = await register(email, 'blocked_user');
    expect(res.status).toBe(400);
    expect(res.body.error.details.find((d) => d.field === 'email').message).toMatch(/students\.towson\.edu/);
    expect(await User.count()).toBe(0);
  });

  test.each(['existing@gmail.com', 'staff@towson.edu', 'user@sub.students.towson.edu'])(
    'blocks login to existing nonstudent-domain account %s even with its correct password',
    async (email) => {
      const { password } = await createUser({ email });
      const res = await request(app).post('/api/auth/login').send({ email, password });
      expect(res.status).toBe(401);
      expect(getSetCookie(res)).toBeUndefined();
    }
  );

  test('invalidates a session if the account email no longer matches', async () => {
    const agent = request.agent(app);
    const email = 'student@students.towson.edu';
    const { user, password } = await createUser({ email });
    expect((await agent.post('/api/auth/login').send({ email, password })).status).toBe(200);
    await user.update({ email: 'old@gmail.com' });
    const result = await agent.get('/api/auth/me');
    expect(result.status).toBe(200);
    expect(result.body.user).toBeNull();
  });
});
