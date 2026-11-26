import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';

function transactionsRef(uid) {
  return collection(db, 'users', uid, 'transactions');
}

// Listen with includeMetadataChanges so pending offline writes show a "Not synced" badge
export function subscribeTransactions(uid, onData, onError) {
  const q = query(transactionsRef(uid), orderBy('date', 'desc'));
  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    (snapshot) => {
      const items = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
        hasPendingWrites: docSnap.metadata.hasPendingWrites,
      }));
      items.sort((a, b) => {
        if (a.date !== b.date) return (b.date || '').localeCompare(a.date || '');
        return (b.createdAtMs || 0) - (a.createdAtMs || 0);
      });
      onData(items, snapshot.metadata.hasPendingWrites);
    },
    (error) => { if (onError) onError(error); }
  );
}

// Never await writes while offline — Firestore commits to local cache immediately
export function addTransaction(uid, data) {
  addDoc(transactionsRef(uid), {
    amount: Number(data.amount),
    type: data.type === 'income' ? 'income' : 'expense',
    category: data.category || 'Other',
    date: data.date,
    note: (data.note || '').trim(),
    createdAtMs: Date.now(),
    createdAt: serverTimestamp(),
  }).catch((err) => console.error('Failed to sync new transaction:', err));
}

export function updateTransaction(uid, transactionId, data) {
  const docRef = doc(db, 'users', uid, 'transactions', transactionId);
  updateDoc(docRef, {
    amount: Number(data.amount),
    type: data.type === 'income' ? 'income' : 'expense',
    category: data.category || 'Other',
    date: data.date,
    note: (data.note || '').trim(),
    updatedAt: serverTimestamp(),
  }).catch((err) => console.error('Failed to sync updated transaction:', err));
}

export function deleteTransaction(uid, transactionId) {
  const docRef = doc(db, 'users', uid, 'transactions', transactionId);
  deleteDoc(docRef).catch((err) => console.error('Failed to sync deleted transaction:', err));
}
