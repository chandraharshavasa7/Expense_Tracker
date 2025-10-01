
import React from 'react';
import { Budget, Category } from '../types';
import ProgressBar from './ProgressBar';

interface CategoryBudgetsProps {
  budget: Budget;
  expensesByCategory: Record<Category, number>;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const CategoryBudgets: React.FC<CategoryBudgetsProps> = ({ budget, expensesByCategory }) => {
  const budgetedCategories = Object.keys(budget.categories).filter(
    cat => budget.categories[cat as Category]! > 0
  ) as Category[];

  if (budgetedCategories.length === 0) {
    return null; // Don't render anything if no category budgets are set
  }

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold text-gray-200 mb-4">Category Budgets</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {budgetedCategories.map(category => {
          const spent = expensesByCategory[category] || 0;
          const categoryBudget = budget.categories[category]!;
          const progress = categoryBudget > 0 ? (spent / categoryBudget) * 100 : 0;
          
          return (
            <div key={category} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-gray-300">{category}</span>
                <span className="text-sm text-gray-400">
                  {formatCurrency(spent)} / {formatCurrency(categoryBudget)}
                </span>
              </div>
              <ProgressBar value={progress} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryBudgets;
