import { Router } from 'express';
import { admin } from '../config/firebaseAdmin.js';
import { authenticateRequest } from '../middleware/authenticate.js';
import { HttpError } from '../utils/httpError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const membersRouter = Router();

// GET /api/members - List all members for institution
membersRouter.get(
  '/',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { page = 1, limit = 20 } = request.query;
    const db = admin.firestore();

    const membersRef = db
      .collection('institutions')
      .doc(institutionId)
      .collection('members');

    const snapshot = await membersRef
      .orderBy('createdAt', 'desc')
      .limit(parseInt(limit))
      .offset((parseInt(page) - 1) * parseInt(limit))
      .get();

    const members = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    response.status(200).json(members);
  })
);

// POST /api/members - Create new member
membersRouter.post(
  '/',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { name, email, phone, membershipType } = request.body;

    if (!name || !email) {
      throw new HttpError(400, 'Missing required fields');
    }

    const db = admin.firestore();
    const membersRef = db.collection('institutions').doc(institutionId).collection('members');

    const docRef = await membersRef.add({
      name,
      email,
      phone: phone || '',
      membershipType: membershipType || 'student',
      totalBorrows: 0,
      joinDate: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    response.status(201).json({
      id: docRef.id,
      message: 'Member created successfully',
    });
  })
);

// GET /api/members/:id - Get specific member
membersRouter.get(
  '/:id',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { id } = request.params;
    const db = admin.firestore();

    const memberRef = db
      .collection('institutions')
      .doc(institutionId)
      .collection('members')
      .doc(id);

    const snapshot = await memberRef.get();

    if (!snapshot.exists) {
      throw new HttpError(404, 'Member not found');
    }

    response.status(200).json({
      id: snapshot.id,
      ...snapshot.data(),
    });
  })
);

// PATCH /api/members/:id - Update member
membersRouter.patch(
  '/:id',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { id } = request.params;
    const updates = request.body;
    const db = admin.firestore();

    const memberRef = db
      .collection('institutions')
      .doc(institutionId)
      .collection('members')
      .doc(id);

    await memberRef.update({
      ...updates,
      updatedAt: new Date(),
    });

    response.status(200).json({
      id,
      message: 'Member updated successfully',
    });
  })
);

// DELETE /api/members/:id - Delete member
membersRouter.delete(
  '/:id',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { id } = request.params;
    const db = admin.firestore();

    const memberRef = db
      .collection('institutions')
      .doc(institutionId)
      .collection('members')
      .doc(id);

    await memberRef.delete();

    response.status(200).json({
      message: 'Member deleted successfully',
    });
  })
);
