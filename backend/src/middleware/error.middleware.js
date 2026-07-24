import { ZodError } from 'zod';

export const notFound = (req, _res, next) => next(Object.assign(
  new Error(`Route ${req.method} ${req.originalUrl} was not found.`),
  { statusCode: 404 },
));

export const errorHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: error.issues.map((issue) => ({ field: issue.path.join('.'), message: issue.message })),
    });
  }

  if (error.code === 'P2002') {
    return res.status(409).json({ success: false, message: 'A record with this value already exists.', errors: [] });
  }

  const statusCode = error.statusCode || 500;
  if (statusCode >= 500) console.error(error);
  return res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? 'Internal server error.' : error.message,
    errors: [],
  });
};
