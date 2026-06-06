import { getAuth } from 'firebase-admin/auth';

import { admin } from '../config/firebaseAdmin.js';
import { HttpError } from '../utils/httpError.js';

function getBearerToken(request) {
  const authorizationHeader = request.header('authorization');

  if (!authorizationHeader) {
    throw new HttpError(401, 'Missing authorization header');
  }

  const [scheme, token] = authorizationHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw new HttpError(401, 'Invalid authorization header');
  }

  return token;
}

function getAppCheckToken(request) {
  const appCheckToken = request.header('x-firebase-appcheck');

  if (!appCheckToken) {
    throw new HttpError(401, 'Missing App Check token');
  }

  return appCheckToken;
}

export function authenticateRequest(request, _response, next) {
  Promise.all([
    getAuth(admin).verifyIdToken(getBearerToken(request)),
    admin.appCheck().verifyToken(getAppCheckToken(request)),
  ])
    .then(([decodedToken, appCheckToken]) => {
      request.authContext = {
        uid: decodedToken.uid,
        claims: decodedToken,
        appCheckToken,
      };
      next();
    })
    .catch((error) => {
      next(error instanceof HttpError ? error : new HttpError(401, 'Unauthorized'));
    });
}
