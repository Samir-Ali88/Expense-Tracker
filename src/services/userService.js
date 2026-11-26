import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from './firebase';

export const DEFAULT_USER_PROFILE = {
  displayName: '',
  currency: 'USD',
  theme: 'dark',
  goals: { weeklySpendingGoal: 0, monthlySpendingGoal: 0, savingsGoal: 0 },
};

export function subscribeUserProfile(uid, onData, onError) {
  const userRef = doc(db, 'users', uid);
  return onSnapshot(
    userRef,
    { includeMetadataChanges: true },
    (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        onData({
          ...DEFAULT_USER_PROFILE,
          ...data,
          goals: { ...DEFAULT_USER_PROFILE.goals, ...(data.goals || {}) },
          hasPendingWrites: snap.metadata.hasPendingWrites,
        });
      } else {
        onData({ ...DEFAULT_USER_PROFILE, hasPendingWrites: false });
      }
    },
    (err) => { if (onError) onError(err); }
  );
}

export function saveUserProfile(uid, partialData) {
  const userRef = doc(db, 'users', uid);
  setDoc(userRef, { ...partialData, updatedAt: serverTimestamp() }, { merge: true }).catch((err) =>
    console.error('Failed to sync user profile:', err)
  );
}

export function subscribeCustomCategories(uid, onData, onError) {
  const catRef = collection(db, 'users', uid, 'categories');
  return onSnapshot(
    catRef,
    { includeMetadataChanges: true },
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
        hasPendingWrites: d.metadata.hasPendingWrites,
      }));
      items.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      onData(items);
    },
    (err) => { if (onError) onError(err); }
  );
}

export function addCustomCategory(uid, name, type = 'expense') {
  const catRef = collection(db, 'users', uid, 'categories');
  addDoc(catRef, { name: name.trim(), type, createdAt: serverTimestamp() }).catch((err) =>
    console.error('Failed to sync custom category:', err)
  );
}

export function deleteCustomCategory(uid, categoryId) {
  const docRef = doc(db, 'users', uid, 'categories', categoryId);
  deleteDoc(docRef).catch((err) => console.error('Failed to sync deleted category:', err));
}
