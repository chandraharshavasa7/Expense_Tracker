import React, { useState, useEffect } from 'react';
import { Transaction, Category, IncomeSource, Expense, Income } from '../types';

interface TransactionFormProps {
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (transaction: Transaction) => void;
  transactionToEdit: Transaction | null;
  onClose: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ addTransaction, updateTransaction, transactionToEdit, onClose }) => {
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category | IncomeSource>(Category.FOOD);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (transactionToEdit) {
      setType(transactionToEdit.type);
      setName(transactionToEdit.name);
      setAmount(transactionToEdit.amount.toString());
      setDate(transactionToEdit.date);
      if (transactionToEdit.type === 'expense') {
        setCategory(transactionToEdit.category);
      } else {
        setCategory(transactionToEdit.source);
      }
    } else {
      // Reset form when adding new
      setName('');
      setAmount('');
      setType('expense');
      setCategory(Category.FOOD);
      setDate(new Date().toISOString().split('T')[0]);
    }
  }, [transactionToEdit]);

  const handleTypeChange = (newType: 'expense' | 'income') => {
      setType(newType);
      // Reset category/source when type changes
      setCategory(newType === 'expense' ? Category.FOOD : IncomeSource.SALARY);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);

    if (!name.trim() || isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid name and a positive amount.');
      return;
    }
    setError('');

    const baseData = { name, amount: numericAmount, date };

    if (type === 'expense') {
      // FIX: Create a correctly-typed object for the specific transaction type to satisfy the discriminated union.
      const expenseData: Omit<Expense, 'id'> = { ...baseData, type: 'expense', category: category as Category };
      if (transactionToEdit) {
        updateTransaction({ ...expenseData, id: transactionToEdit.id });
      } else {
        addTransaction(expenseData);
      }
    } else {
      // FIX: Create a correctly-typed object for the specific transaction type to satisfy the discriminated union.
      const incomeData: Omit<Income, 'id'> = { ...baseData, type: 'income', source: category as IncomeSource };
      if (transactionToEdit) {
        updateTransaction({ ...incomeData, id: transactionToEdit.id });
      } else {
        addTransaction(incomeData);
      }
    }

    onClose();
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg mb-8 border border-gray-700">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold">{transactionToEdit ? 'Edit Transaction' : 'Add New Transaction'}</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
      
       {!transactionToEdit && (
        <div className="mb-6 flex border border-gray-700 rounded-lg p-1">
            <button onClick={() => handleTypeChange('expense')} className={`w-1/2 py-2 rounded-md transition-colors ${type === 'expense' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}>Expense</button>
            <button onClick={() => handleTypeChange('income')} className={`w-1/2 py-2 rounded-md transition-colors ${type === 'income' ? 'bg-green-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}>Income</button>
        </div>
       )}

      {error && <p className="text-red-400 bg-red-900/50 p-2 rounded-md mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label htmlFor="name" className="block text-sm font-medium text-gray-300">Name</label>
          <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-300">Amount (₹)</label>
          <input type="number" id="amount" value={amount} onChange={e => setAmount(e.target.value)} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-300">{type === 'expense' ? 'Category' : 'Source'}</label>
          <select id="category" value={category} onChange={e => setCategory(e.target.value as Category | IncomeSource)} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
            {type === 'expense' 
                ? Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)
                : Object.values(IncomeSource).map(src => <option key={src} value={src}>{src}</option>)
            }
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="date" className="block text-sm font-medium text-gray-300">Date</label>
          <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
        </div>
        <div className="md:col-span-2 text-right">
          <button type="submit" className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
            {transactionToEdit ? 'Save Changes' : `Add ${type === 'expense' ? 'Expense' : 'Income'}`}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransactionForm;