import { Router } from 'express';
import { admin } from '../config/firebaseAdmin.js';
import { authenticateRequest } from '../middleware/authenticate.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const analyticsRouter = Router();

// GET /api/analytics/summary - Get analytics summary
analyticsRouter.get(
  '/summary',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const db = admin.firestore();

    // Get total books
    const booksSnapshot = await db
      .collection('institutions')
      .doc(institutionId)
      .collection('books')
      .count()
      .get();

    // Get active members
    const membersSnapshot = await db
      .collection('institutions')
      .doc(institutionId)
      .collection('members')
      .count()
      .get();

    // Get active loans
    const activeLoansSnapshot = await db
      .collection('institutions')
      .doc(institutionId)
      .collection('loans')
      .where('status', '==', 'active')
      .count()
      .get();

    // Get overdue loans
    const overdueLoansSnapshot = await db
      .collection('institutions')
      .doc(institutionId)
      .collection('loans')
      .where('status', '==', 'active')
      .where('dueDate', '<', new Date())
      .count()
      .get();

    response.status(200).json({
      totalBooks: booksSnapshot.data().count,
      activeMembers: membersSnapshot.data().count,
      activeLoans: activeLoansSnapshot.data().count,
      overdueItems: overdueLoansSnapshot.data().count,
    });
  })
);

// GET /api/analytics/trends - Get monthly trends
analyticsRouter.get(
  '/trends',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { months = 6 } = request.query;
    const db = admin.firestore();

    const trends = [];
    const now = new Date();

    for (let i = months - 1; i >= 0; i--) {
      const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);

      const loansSnapshot = await db
        .collection('institutions')
        .doc(institutionId)
        .collection('loans')
        .where('borrowDate', '>=', monthStart)
        .where('borrowDate', '<=', monthEnd)
        .count()
        .get();

      trends.push({
        month: monthStart.toLocaleString('default', { month: 'long', year: 'numeric' }),
        loans: loansSnapshot.data().count,
      });
    }

    response.status(200).json(trends);
  })
);

// GET /api/analytics/top-books - Get top borrowed books
analyticsRouter.get(
  '/top-books',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { limit = 10 } = request.query;
    const db = admin.firestore();

    const booksSnapshot = await db
      .collection('institutions')
      .doc(institutionId)
      .collection('books')
      .orderBy('borrowCount', 'desc')
      .limit(parseInt(limit))
      .get();

    const topBooks = booksSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    response.status(200).json(topBooks);
  })
);
