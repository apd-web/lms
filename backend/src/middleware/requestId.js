import { randomUUID } from 'node:crypto';

export function requestId(request, response, next) {
  const incomingRequestId = request.header('x-request-id');
  const requestIdValue = incomingRequestId && incomingRequestId.trim().length > 0 ? incomingRequestId : randomUUID();

  request.requestId = requestIdValue;
  response.setHeader('x-request-id', requestIdValue);
  next();
}
