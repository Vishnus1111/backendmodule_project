const User = require('../models/User');
const bcrypt = require('bcryptjs');

async function register({ name, email, password }) {
  const existing = await User.findOne({ email });
  if (existing) return { error: 'Email already registered' };
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  return { user };
}

async function authenticate({ email, password }) {
  const user = await User.findOne({ email });
  if (!user) return { error: 'Invalid credentials' };
  const match = await bcrypt.compare(password, user.password);
  if (!match) return { error: 'Invalid credentials' };
  return { user };
}

module.exports = { register, authenticate };
