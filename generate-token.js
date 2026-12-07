import jwt from 'jsonwebtoken';

const JWT_SECRET = '123';
const USER_ID = '6a83217b6f78fd1bd1d7d869';

// Create login JWT (same structure as in auth-controller.ts)
const token = jwt.sign(
  {
    userId: USER_ID,
    purpose: 'login',
  },
  JWT_SECRET,
  { expiresIn: '7d' }
);

console.log('JWT Token:');
console.log(token);
console.log('\n---');
console.log('To use in frontend, set this as a cookie named "token" or include in Authorization header as Bearer token');
console.log('\nDecoded payload:');
const decoded = jwt.decode(token);
console.log(JSON.stringify(decoded, null, 2));