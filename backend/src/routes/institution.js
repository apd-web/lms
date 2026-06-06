import { Router } from 'express';
import { getAuth } from 'firebase-admin/auth';
import { admin } from '../config/firebaseAdmin.js';
import { authenticateRequest } from '../middleware/authenticate.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/httpError.js';

export const institutionRouter = Router();

institutionRouter.post(
  '/onboard',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { name, slug } = request.body;
    const uid = request.authContext.uid;

    if (!name || !slug) {
      throw new HttpError(400, 'Missing name or slug');
    }

    const db = admin.firestore();
    const institutionId = slug.toLowerCase();
    
    // 1. Create Institution Doc
    await db.collection('institutions').doc(institutionId).set({
      name,
      slug,
      ownerId: uid,
      status: 'active',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    // 2. Set Custom Claims for User
    await getAuth(admin).setCustomUserClaims(uid, {
      institutionId: institutionId,
      role: 'INSTITUTION_OWNER',
    });

    // 3. Update User Doc
    await db.collection('users').doc(uid).set({
      email: request.authContext.claims.email,
      institutionId: institutionId,
      role: 'INSTITUTION_OWNER',
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });

    response.status(201).json({
      message: 'Institution onboarded successfully',
      institutionId,
    });
  })
);
