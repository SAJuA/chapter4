const jwt = require('jsonwebtoken');
require('dotenv').config();

const secret = process.env.JWT_SECRET || 'super_secret_industrial_key';
const token = process.argv[2];

if (!token) {
    console.log('Usage: node verify_token.js <your_jwt_token_here>');
    process.exit(1);
}

try {
    const decoded = jwt.verify(token, secret);
    console.log('✅ Token is valid. Payload:', decoded);
} catch (error) {
    console.error('❌ Invalid token:', error.message);
}