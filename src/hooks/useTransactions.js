import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscribeTransactions } from '../services/transactionService';

export function useTransactions() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasPendingSync, setHasPendingSync] = useState(false);

  useEffect(() => {
    if (!user?.uid) {
      setTransactions([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const unsubscribe = subscribeTransactions(
      user.uid,
      (items, pending) => {
        setTransactions(items);
        setHasPendingSync(pending);
        setLoading(false);
      },
      (err) => {
        console.error('Transactions listener error:', err);
        setLoading(false);
      }
    );
    return unsubscribe;
  }, [user?.uid]);

  return { transactions, loading, hasPendingSync };
}
