'use strict';
const { isTowsonStudentEmail, accountEmailAllowed } = require('../../constants/auth');

describe('Exact student email eligibility', () => {
  test.each(['student@students.towson.edu', ' STUDENT@STUDENTS.TOWSON.EDU '])('accepts %s', email => {
    expect(isTowsonStudentEmail(email)).toBe(true);
  });
  test.each(['user@gmail.com', 'staff@towson.edu', 'user@sub.students.towson.edu', 'user@students.towson.edu.evil.com', 'user@@students.towson.edu', '@students.towson.edu', 'user students@students.towson.edu', null])('rejects %s', email => {
    expect(isTowsonStudentEmail(email)).toBe(false);
    expect(accountEmailAllowed(email, { isTest: false, allowedEmailDomains: ['gmail.com', 'towson.edu'] })).toBe(false);
  });
  test('production defaults to student-only even with an empty allowlist', () => {
    expect(accountEmailAllowed('student@students.towson.edu', { isTest: false, allowedEmailDomains: [] })).toBe(true);
    expect(accountEmailAllowed('user@gmail.com', { isTest: false, allowedEmailDomains: [] })).toBe(false);
  });
});
