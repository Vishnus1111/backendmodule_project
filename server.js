const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const connectDB = require('./config/db');
const { failure } = require('./utils/response');

const userRoutes = require('./routes/userRoutes');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Basic rate limiting (adjust as needed)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

// Routes
app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);

// 404 handler
app.use((req, res) => failure(res, 'Route not found', 404));

// Central error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Error:', err.message); // log internally
  if (err.name === 'ValidationError') {
    return failure(res, err.message, 400);
  }
  return failure(res, 'Internal server error', 500);
});

// Start server after DB connect
connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/mernbackend')
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  });

