import React, { useState } from 'react';
import { Budget, Category } from '../types';

interface BudgetModalProps {
  initialBudget: Budget;
  onSave: (newBudget: Budget) => void;
  onClose: () => void;
}

const BudgetModal: React.FC<BudgetModalProps> = ({ initialBudget, onSave, onClose }) => {
  const [currentBudget, setCurrentBudget] = useState(initialBudget);

  const handleOverallChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentBudget({ ...currentBudget, overall: Number(e.target.value) || 0 });
  };
  
  const handleIncomeGoalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentBudget({ ...currentBudget, incomeGoal: Number(e.target.value) || 0 });
  };

  const handleCategoryChange = (category: Category, value: string) => {
    const newCategories = { ...currentBudget.categories };
    const numericValue = Number(value);
    if (!isNaN(numericValue) && numericValue > 0) {
      newCategories[category] = numericValue;
    } else {
      delete newCategories[category];
    }
    setCurrentBudget({ ...currentBudget, categories: newCategories });
  };

  const handleSave = () => {
    onSave(currentBudget);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity">
      <div className="bg-gray-800 rounded-lg shadow-xl p-6 max-w-lg w-full border border-gray-700 m-4 transform transition-all">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white">Manage Budgets & Goals</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <p className="text-gray-400 mb-6">Set your income goals and spending limits for the month.</p>
        
        <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
          <div className="space-y-6">
             <div>
              <label htmlFor="incomeGoal" className="block text-lg font-medium text-gray-300">Monthly Income Goal (₹)</label>
              <input
                type="number"
                id="incomeGoal"
                value={currentBudget.incomeGoal}
                onChange={handleIncomeGoalChange}
                placeholder="e.g., 100000"
                className="mt-2 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-teal-500 focus:border-teal-500 text-lg"
              />
            </div>
            <div>
              <label htmlFor="overallBudget" className="block text-lg font-medium text-gray-300">Overall Monthly Expense Budget (₹)</label>
              <input
                type="number"
                id="overallBudget"
                value={currentBudget.overall}
                onChange={handleOverallChange}
                placeholder="e.g., 50000"
                className="mt-2 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-lg"
              />
            </div>
            <div>
                <h4 className="text-lg font-medium text-gray-300">Expense Category Budgets (Optional)</h4>
                 <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {Object.values(Category).map(cat => (
                        <div key={cat}>
                            <label htmlFor={`category-${cat}`} className="block text-sm font-medium text-gray-400">{cat}</label>
                            <input
                                type="number"
                                id={`category-${cat}`}
                                value={currentBudget.categories[cat] || ''}
                                onChange={e => handleCategoryChange(cat, e.target.value)}
                                placeholder="Not set"
                                className="mt-1 block w-full bg-gray-900/50 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                    ))}
                 </div>
            </div>
          </div>
          <div className="mt-8 flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-4 border border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-300 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
            >
              Save Budgets
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BudgetModal;