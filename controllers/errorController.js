const AppError = require('../utils/appError');

/**
 * Handle cast errors thrown by Mongoose when an invalid MongoDB ID is
 * provided.
 */
const handleCastErrorDB = err => {
  const message = `Invalid ${err.path}: ${err.value}.`;
  return new AppError(message, 400);
};

/**
 * Handle duplicate field errors thrown by MongoDB when unique fields are
 * violated.
 */
const handleDuplicateFieldsDB = err => {
  const message = `Duplicate field value: ${JSON.stringify(
    err.keyValue,
  )}. Please use another value!`;
  return new AppError(message, 400);
};

/**
 * Handle validation errors from Mongoose.
 */
const handleValidationErrorDB = err => {
  return new AppError(err.message, 400);
};

/**
 * Handle JWT errors from jsonwebtoken.
 */
const handleJsonWebTokenError = () =>
  new AppError('Invalid token. Please log in again!', 401);

const handleTokenExpiredError = () =>
  new AppError('Your token has expired! Please log in again.', 401);

const sendErrorDev = (err, res) => {
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    error: err,
    stack: err.stack,
  });
};

const sendErrorProd = (err, res) => {
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  } else {
    console.error('ERROR 💥', err);
    res.status(500).json({
      status: 'error',
      message: 'Something went very wrong!',
    });
  }
};

module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(err, res);
  } else {
    let error = { ...err, message: err.message };
    if (error.name === 'CastError') error = handleCastErrorDB(error);
    if (error.code === 11000) error = handleDuplicateFieldsDB(error);
    if (error.name === 'ValidationError')
      error = handleValidationErrorDB(error);
    if (error.name === 'JsonWebTokenError')
      error = handleJsonWebTokenError();
    if (error.name === 'TokenExpiredError')
      error = handleTokenExpiredError();
    sendErrorProd(error, res);
  }
};