import React from 'react';
import ProgressBar from './ProgressBar';
import { Budget } from '../types';

interface DashboardProps {
  totalIncome: number;
  totalExpenses: number;
  budget: Budget;
  onManageBudget: () => void;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const Dashboard: React.FC<DashboardProps> = ({ totalIncome, totalExpenses, budget, onManageBudget }) => {
  const balance = totalIncome - totalExpenses;
  const expenseProgress = budget.overall > 0 ? (totalExpenses / budget.overall) * 100 : 0;
  const incomeProgress = budget.incomeGoal > 0 ? (totalIncome / budget.incomeGoal) * 100 : 0;

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-2xl border border-gray-700">
        <div className="flex justify-between items-start mb-6">
            <div>
                <h2 className="text-2xl font-bold text-white">Monthly Overview</h2>
                <p className="text-gray-400">Your financial summary for the current month.</p>
            </div>
            <button onClick={onManageBudget} className="text-sm bg-indigo-600/50 text-indigo-300 hover:bg-indigo-600/80 hover:text-white transition-colors py-2 px-4 rounded-lg font-semibold">
                Manage Budgets & Goals
            </button>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-gray-900/50 rounded-lg text-center">
          <p className="text-sm text-gray-400">Total Income</p>
          <p className="text-3xl font-bold text-green-400">{formatCurrency(totalIncome)}</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-lg text-center">
          <p className="text-sm text-gray-400">Total Expenses</p>
          <p className="text-3xl font-bold text-red-400">{formatCurrency(totalExpenses)}</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-lg text-center">
          <p className="text-sm text-gray-400">Net Balance</p>
          <p className={`text-3xl font-bold ${balance >= 0 ? 'text-blue-400' : 'text-yellow-400'}`}>
            {formatCurrency(balance)}
          </p>
        </div>
      </div>
       <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
            <span className="text-sm text-gray-400 block mb-2">Monthly Income Goal</span>
            <ProgressBar value={incomeProgress} variant="income" />
            <div className="flex justify-between items-center mt-1 text-sm text-gray-300">
                <span>{formatCurrency(totalIncome)}</span>
                <span className="font-semibold">{formatCurrency(budget.incomeGoal)}</span>
            </div>
        </div>
        <div>
            <span className="text-sm text-gray-400 block mb-2">Monthly Expense Budget</span>
            <ProgressBar value={expenseProgress} />
            <div className="flex justify-between items-center mt-1 text-sm text-gray-300">
                <span>{formatCurrency(totalExpenses)}</span>
                <span className="font-semibold">{formatCurrency(budget.overall)}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;