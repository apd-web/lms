import admin from 'firebase-admin';

import { env } from './env.js';

function createCredential() {
  if (env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    const serviceAccount = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT_JSON);

    return admin.credential.cert(serviceAccount);
  }

  return admin.credential.applicationDefault();
}

const app = admin.apps.length
  ? admin.app()
  : admin.initializeApp({
      credential: createCredential(),
      projectId: env.FIREBASE_PROJECT_ID,
      storageBucket: env.FIREBASE_STORAGE_BUCKET,
    });

export { admin, app };
