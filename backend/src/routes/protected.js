import { Router } from 'express';

import { authenticateRequest } from '../middleware/authenticate.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const protectedRouter = Router();

protectedRouter.get(
  '/status',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    response.status(200).json({
      status: 'secured',
      uid: request.authContext.uid,
      appCheck: true,
    });
  }),
);
