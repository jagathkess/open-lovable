const logger = require('../utils/logger');

class AppError extends Error {
  constructor(message, status = 500, isOperational = true) {
    super(message);
    this.status = status;
    this.isOperational = isOperational;
  }
}

const handler = (err, req, res, next) => {
  logger.error(err);
  if (process.env.NODE_ENV === 'production' && !err.isOperational) {
    return res.status(500).json({ message: 'Internal server error' });
  }
  res.status(err.status || 500).json({ message: err.message || 'Error' });
};

module.exports = { AppError, handler };