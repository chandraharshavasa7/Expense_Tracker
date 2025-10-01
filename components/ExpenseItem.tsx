import React from 'react';
import { Transaction, Category, IncomeSource } from '../types';

interface TransactionItemProps {
  transaction: Transaction;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

const categoryColors: Record<Category, string> = {
    [Category.FOOD]: 'bg-red-500/20 text-red-300 border-red-500/30',
    [Category.TRANSPORT]: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    [Category.SHOPPING]: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    [Category.BILLS]: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    [Category.ENTERTAINMENT]: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
    [Category.HEALTH]: 'bg-green-500/20 text-green-300 border-green-500/30',
    [Category.EDUCATION]: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    [Category.OTHER]: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
};

const incomeSourceColors: Record<IncomeSource, string> = {
    [IncomeSource.SALARY]: 'bg-green-500/20 text-green-300 border-green-500/30',
    [IncomeSource.FREELANCE]: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
    [IncomeSource.INVESTMENTS]: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    [IncomeSource.GIFT]: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    [IncomeSource.OTHER]: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
};


const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
};

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
};

const TransactionItem: React.FC<TransactionItemProps> = ({ transaction, onEdit, onDelete }) => {
  const isExpense = transaction.type === 'expense';
  const tag = isExpense ? transaction.category : transaction.source;
  const tagColor = isExpense ? categoryColors[transaction.category] : incomeSourceColors[transaction.source];

  return (
    <div className="bg-gray-800/50 p-4 rounded-lg flex items-center justify-between hover:bg-gray-800 transition-colors duration-200 border border-gray-700">
      <div className="flex items-center gap-4">
        <div>
          <p className="font-bold text-lg text-gray-100">{transaction.name}</p>
          <p className="text-sm text-gray-400">{formatDate(transaction.date)}</p>
        </div>
        <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${tagColor}`}>
            {tag}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <p className={`text-lg font-semibold ${isExpense ? 'text-gray-200' : 'text-green-400'}`}>
            {isExpense ? '' : '+'}
            {formatCurrency(transaction.amount)}
        </p>
        <div className="flex items-center gap-2">
          <button onClick={() => onEdit(transaction)} className="text-gray-400 hover:text-indigo-400 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" /></svg>
          </button>
          <button onClick={() => onDelete(transaction.id)} className="text-gray-400 hover:text-red-400 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;
