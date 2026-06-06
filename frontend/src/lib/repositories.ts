import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface Institution {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  status: 'active' | 'suspended';
  createdAt: any;
  updatedAt: any;
}

export const institutionRepository = {
  async getById(id: string): Promise<Institution | null> {
    const docRef = doc(db, 'institutions', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data() as Institution) : null;
  },

  async create(institution: Omit<Institution, 'createdAt' | 'updatedAt'>): Promise<void> {
    const docRef = doc(db, 'institutions', institution.id);
    await setDoc(docRef, {
      ...institution,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  },
};
