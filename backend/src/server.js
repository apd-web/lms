import { createApp } from './app.js';
import { env } from './config/env.js';

const app = createApp();

app.listen(env.PORT, () => {
  process.stdout.write(`lms-backend listening on port ${env.PORT}\n`);
});
