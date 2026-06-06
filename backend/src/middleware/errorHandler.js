import { HttpError } from '../utils/httpError.js';

export function notFoundHandler(request, response) {
  response.status(404).json({
    error: 'Not Found',
    requestId: request.requestId,
  });
}

export function errorHandler(error, request, response, _next) {
  const statusCode = error instanceof HttpError ? error.statusCode : 500;
  const message = error instanceof HttpError ? error.message : 'Internal Server Error';

  response.status(statusCode).json({
    error: message,
    requestId: request.requestId,
    ...(error instanceof HttpError && error.details ? { details: error.details } : {}),
  });
}
