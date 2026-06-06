import { Router } from 'express';
import { admin } from '../../config/firebaseAdmin.js';
import { authenticateRequest } from '../../middleware/authenticate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { HttpError } from '../../utils/httpError.js';

export const catalogRouter = Router();

// Get all books for an institution
catalogRouter.get(
  '/books',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const db = admin.firestore();
    
    const snapshot = await db.collection('institutions')
      .doc(institutionId)
      .collection('books')
      .orderBy('createdAt', 'desc')
      .get();

    const books = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    response.json(books);
  })
);

// Add new book
catalogRouter.post(
  '/books',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext.claims;
    const { title, author, isbn, category } = request.body;

    if (!title) throw new HttpError(400, 'Title is required');

    const db = admin.firestore();
    const bookRef = db.collection('institutions').doc(institutionId).collection('books').doc();

    await bookRef.set({
      title,
      author,
      isbn,
      category,
      availableCount: 1,
      totalCount: 1,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    response.status(201).json({ id: bookRef.id, message: 'Book added' });
  })
);
