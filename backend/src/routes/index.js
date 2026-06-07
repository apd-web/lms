import { Router } from 'express';

import { protectedRouter } from './protected.js';
import { institutionRouter } from './institution.js';
import { catalogRouter } from './catalog/index.js';
import { membersRouter } from './members.js';
import { circulationRouter } from './circulation.js';
import { analyticsRouter } from './analytics.js';

export const apiRouter = Router();

apiRouter.get('/', (_request, response) => {
  response.status(200).json({
    name: 'lms-backend',
    version: '0.1.0',
    status: 'ready',
  });
});

apiRouter.use('/protected', protectedRouter);
apiRouter.use('/institutions', institutionRouter);
apiRouter.use('/catalog', catalogRouter);
apiRouter.use('/members', membersRouter);
apiRouter.use('/circulation', circulationRouter);
apiRouter.use('/analytics', analyticsRouter);
