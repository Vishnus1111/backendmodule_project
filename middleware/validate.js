const { validationResult } = require('express-validator');
const { failure } = require('../utils/response');

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return failure(res, 'Validation error', 422, errors.array());
  }
  next();
}

module.exports = validate;
