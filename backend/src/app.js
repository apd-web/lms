import compression from 'compression';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import pinoHttp from 'pino-http';
import pino from 'pino';

import { env } from './config/env.js';
import { apiRateLimit } from './middleware/rateLimit.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { requestId } from './middleware/requestId.js';
import { apiRouter } from './routes/index.js';
import { healthRouter } from './routes/health.js';

const logger = pino({ level: env.LOG_LEVEL });

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.get('/healthz', (_request, response) => {
    response.status(200).json({
      status: 'ok',
      service: 'lms-backend',
      timestamp: new Date().toISOString(),
    });
  });

  app.use(requestId);
  app.use(
    pinoHttp({
      logger,
      genReqId: (request) => request.requestId,
      customProps: (request) => ({ requestId: request.requestId }),
    }),
  );
  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGINS ? env.CORS_ORIGINS.split(',').map((origin) => origin.trim()).filter(Boolean) : false,
      credentials: true,
    }),
  );
  app.use(compression());
  app.use(express.json({ limit: '1mb' }));
  app.use('/api', apiRateLimit, apiRouter);
  app.use('/api/health', healthRouter);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
