import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useTransactions } from '../hooks/useTransactions';
import { useUserData } from '../hooks/useUserData';
import { addTransaction, deleteTransaction, updateTransaction } from '../services/transactionService';
import { saveUserProfile } from '../services/userService';
import Header from './Header';
import BottomNav from './BottomNav';
import Sidebar from './Sidebar';
import TransactionModal from './TransactionModal';
import GoalsModal from './GoalsModal';

export default function Layout() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const isOnline = useOnlineStatus();
  const { transactions, loading: txLoading, hasPendingSync } = useTransactions();
  const { profile, customCategories, loading: profileLoading } = useUserData();

  const [txModalOpen, setTxModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [goalsModalOpen, setGoalsModalOpen] = useState(false);

  const openAddModal = () => {
    setEditingTx(null);
    setTxModalOpen(true);
  };

  const openEditModal = (tx) => {
    setEditingTx(tx);
    setTxModalOpen(true);
  };

  const handleSaveTransaction = (data) => {
    if (!user?.uid) return;
    if (data.id) {
      updateTransaction(user.uid, data.id, data);
      showToast(isOnline ? 'Transaction updated' : 'Updated locally (offline)', 'success');
    } else {
      addTransaction(user.uid, data);
      showToast(isOnline ? 'Transaction added' : 'Saved locally (offline)', 'success');
    }
  };

  const handleDeleteTransaction = (txId) => {
    if (!user?.uid) return;
    deleteTransaction(user.uid, txId);
    showToast(isOnline ? 'Transaction deleted' : 'Deleted locally (offline)', 'info');
  };

  const handleSaveGoals = (nextGoals) => {
    if (!user?.uid) return;
    saveUserProfile(user.uid, { goals: nextGoals });
    showToast('Goals updated', 'success');
  };

  const outletContext = {
    transactions,
    txLoading,
    hasPendingSync,
    profile,
    customCategories,
    profileLoading,
    isOnline,
    openAddModal,
    openEditModal,
    openGoalsModal: () => setGoalsModalOpen(true),
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Sidebar
        onAddClick={openAddModal}
        displayName={profile.displayName || user?.displayName}
        email={user?.email}
      />

      <div className="flex-1 min-w-0 flex flex-col md:ml-56">
        <Header isOnline={isOnline} hasPendingSync={hasPendingSync} />

        <main className="flex-1 min-w-0 w-full px-5 sm:px-8 md:pl-10 lg:pl-12 lg:pr-10 pt-6 pb-28 md:pb-10">
          <Outlet context={outletContext} />
        </main>

        <BottomNav onAddClick={openAddModal} />
      </div>

      <TransactionModal
        isOpen={txModalOpen}
        onClose={() => setTxModalOpen(false)}
        onSave={handleSaveTransaction}
        onDelete={handleDeleteTransaction}
        editingTransaction={editingTx}
        customCategories={customCategories}
        currency={profile.currency || 'USD'}
      />

      <GoalsModal
        isOpen={goalsModalOpen}
        onClose={() => setGoalsModalOpen(false)}
        goals={profile.goals}
        currency={profile.currency || 'USD'}
        onSave={handleSaveGoals}
      />
    </div>
  );
}