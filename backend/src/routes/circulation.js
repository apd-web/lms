import { Router } from 'express';
import { admin } from '../config/firebaseAdmin.js';
import { authenticateRequest } from '../middleware/authenticate.js';
import { HttpError } from '../utils/httpError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const circulationRouter = Router();

// GET /api/circulation/loans - List all loans for institution
circulationRouter.get(
  '/loans',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { status, page = 1, limit = 20 } = request.query;
    const db = admin.firestore();

    let query = db
      .collection('institutions')
      .doc(institutionId)
      .collection('loans')
      .orderBy('borrowDate', 'desc');

    if (status) {
      query = query.where('status', '==', status);
    }

    const snapshot = await query
      .limit(parseInt(limit))
      .offset((parseInt(page) - 1) * parseInt(limit))
      .get();

    const loans = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    response.status(200).json(loans);
  })
);

// POST /api/circulation/loans - Create new loan
circulationRouter.post(
  '/loans',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { memberId, bookId, borrowDate, dueDate } = request.body;

    if (!memberId || !bookId) {
      throw new HttpError(400, 'Missing required fields');
    }

    const db = admin.firestore();
    const loansRef = db.collection('institutions').doc(institutionId).collection('loans');

    const docRef = await loansRef.add({
      memberId,
      bookId,
      borrowDate: borrowDate || new Date(),
      dueDate: dueDate || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
      returnDate: null,
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    response.status(201).json({
      id: docRef.id,
      message: 'Loan created successfully',
    });
  })
);

// PATCH /api/circulation/loans/:id/return - Process loan return
circulationRouter.patch(
  '/loans/:id/return',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { id } = request.params;
    const db = admin.firestore();

    const loanRef = db
      .collection('institutions')
      .doc(institutionId)
      .collection('loans')
      .doc(id);

    const snapshot = await loanRef.get();

    if (!snapshot.exists) {
      throw new HttpError(404, 'Loan not found');
    }

    await loanRef.update({
      returnDate: new Date(),
      status: 'returned',
      updatedAt: new Date(),
    });

    response.status(200).json({
      id,
      message: 'Loan returned successfully',
    });
  })
);

// GET /api/circulation/overdue - Get overdue loans
circulationRouter.get(
  '/overdue',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const db = admin.firestore();

    const snapshot = await db
      .collection('institutions')
      .doc(institutionId)
      .collection('loans')
      .where('status', '==', 'active')
      .where('dueDate', '<', new Date())
      .get();

    const overdueLoans = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      status: 'overdue',
    }));

    response.status(200).json(overdueLoans);
  })
);

// PATCH /api/circulation/loans/:id - Update loan status
circulationRouter.patch(
  '/loans/:id',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { id } = request.params;
    const updates = request.body;
    const db = admin.firestore();

    const loanRef = db
      .collection('institutions')
      .doc(institutionId)
      .collection('loans')
      .doc(id);

    await loanRef.update({
      ...updates,
      updatedAt: new Date(),
    });

    response.status(200).json({
      id,
      message: 'Loan updated successfully',
    });
  })
);
