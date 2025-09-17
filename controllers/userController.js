const { register, authenticate } = require('../services/userService');
const { sign } = require('../utils/jwt');
const { success, failure } = require('../utils/response');

// Helper to wrap async without try/catch repetition
const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// POST /api/users/register
exports.registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const { user, error } = await register({ name, email, password });
  if (error) return failure(res, error, error === 'Email already registered' ? 409 : 400);
  return success(res, { id: user._id, name: user.name, email: user.email, createdAt: user.createdAt }, 'User registered', 201);
});

// POST /api/users/login
exports.loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, error } = await authenticate({ email, password });
  if (error) return failure(res, error, 401);
  const token = sign({ userId: user._id, email: user.email });
  return success(res, { token }, 'Login successful');
});

