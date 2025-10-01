import React from 'react';
import { Transaction } from '../types';
import TransactionItem from './ExpenseItem';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, onEdit, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-800 rounded-lg border-2 border-dashed border-gray-700">
        <p className="text-gray-400">No transactions recorded for this month yet.</p>
        <p className="text-gray-500 text-sm mt-2">Click "Add Transaction" to get started!</p>
      </div>
    );
  }

  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-3">
      {sortedTransactions.map(transaction => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TransactionList;
