import { Router } from 'express';

import { protectedRouter } from './protected.js';
import { institutionRouter } from './institution.js';
import { catalogRouter } from './catalog/index.js';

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
