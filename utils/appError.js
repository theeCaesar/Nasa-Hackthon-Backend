class AppError extends Error {
  /**
   * Create a new operational error. Operational errors are
   * predictable failures (e.g. invalid input, missing resources) and
   * will be reported to clients. All other errors are considered
   * programming errors and will be hidden from clients in production.
   *
   * @param {string} message The error message
   * @param {number} statusCode The HTTP status code to return
   */
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;