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
  const idTokenPromise = getAuth(admin).verifyIdToken(getBearerToken(request));
  
  // Skip App Check validation for localhost/development
  const isLocalhost = request.hostname === 'localhost' || request.hostname === '127.0.0.1';
  
  if (isLocalhost) {
    // Development mode: only verify ID token
    idTokenPromise
      .then((decodedToken) => {
        request.authContext = {
          uid: decodedToken.uid,
          claims: decodedToken,
          appCheckToken: null,
        };
        next();
      })
      .catch((error) => {
        next(error instanceof HttpError ? error : new HttpError(401, 'Unauthorized'));
      });
  } else {
    // Production mode: verify both ID token and App Check token
    Promise.all([
      idTokenPromise,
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
}
