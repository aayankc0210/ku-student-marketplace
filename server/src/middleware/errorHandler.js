/**
 * Catch-all middleware for unmatched routes.
 * Forwards a 404 Error to the centralized errorHandler.
 */
function notFound(req, res, next) {
  const err = new Error(`Route not found: ${req.originalUrl}`)
  err.statusCode = 404
  next(err)
}

/**
 * Shared Express error-handling middleware (4 parameters required by Express).
 * Normalizes common Mongoose errors into clean HTTP status codes and JSON.
 */
function errorHandler(err, req, res, _next) {
  console.error('[ErrorHandler]', err)

  let statusCode = err.statusCode || 500
  let message = err.message || 'Internal Server Error'

  // Mongoose schema validation error
  if (err.name === 'ValidationError') {
    statusCode = 400
    const details = Object.values(err.errors || {}).map((e) => e.message)
    if (details.length > 0) {
      message = details.join(', ')
    }
  } else if (err.name === 'CastError') {
    // Invalid MongoDB ObjectId or type cast failure
    statusCode = 400
    message = `Invalid ${err.path || 'ID'} format`
  } else if (err.code === 11000) {
    // MongoDB duplicate key error (e.g., unique email or category slug)
    statusCode = 409
    const field = Object.keys(err.keyValue || {})[0] || 'field'
    message = `Duplicate value for ${field}`
  }

  const payload = { message }
  if (process.env.NODE_ENV !== 'production') {
    payload.stack = err.stack
  }

  res.status(statusCode).json(payload)
}

module.exports = {
  notFound,
  errorHandler,
}
