
import React, { useState, useMemo, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Transaction, Budget, Category, Expense } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/ExpenseForm';
import TransactionList from './components/ExpenseList';
import NotificationModal from './components/NotificationModal';
import SettingsModal from './components/SettingsModal';
import BudgetModal from './components/BudgetModal';
import CategoryBudgets from './components/CategoryBudgets';
import IncomeGoalModal from './components/IncomeGoalModal';

const App: React.FC = () => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);
  const [budget, setBudget] = useLocalStorage<Budget>('expenseBudget', { overall: 50000, categories: {}, incomeGoal: 100000 });
  const [email, setEmail] = useLocalStorage<string>('userEmail', '');
  const [phone, setPhone] = useLocalStorage<string>('userPhone', '');
  
  const [transactionToEdit, setTransactionToEdit] = useState<Transaction | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  
  const [hasShownLimitNotification, setHasShownLimitNotification] = useState(false);
  const [isLimitNotificationOpen, setIsLimitNotificationOpen] = useState(false);
  
  const [hasShownIncomeGoalNotification, setHasShownIncomeGoalNotification] = useState(false);
  const [isIncomeGoalNotificationOpen, setIsIncomeGoalNotificationOpen] = useState(false);

  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);

  const { currentMonthExpenses, currentMonthIncomes } = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const currentTransactions = transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date);
      return transactionDate.getMonth() === currentMonth && transactionDate.getFullYear() === currentYear;
    });
    return {
        currentMonthExpenses: currentTransactions.filter(t => t.type === 'expense') as Expense[],
        currentMonthIncomes: currentTransactions.filter(t => t.type === 'income'),
    }
  }, [transactions]);

  const totalExpenses = useMemo(() => {
    return currentMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [currentMonthExpenses]);

  const totalIncome = useMemo(() => {
    return currentMonthIncomes.reduce((sum, income) => sum + income.amount, 0);
  }, [currentMonthIncomes]);
  
  const expensesByCategory = useMemo(() => {
    return currentMonthExpenses.reduce((acc, expense) => {
      if (!acc[expense.category]) {
        acc[expense.category] = 0;
      }
      acc[expense.category] += expense.amount;
      return acc;
    }, {} as Record<Category, number>);
  }, [currentMonthExpenses]);


  useEffect(() => {
    const limitReached = budget.overall > 0 && totalExpenses >= budget.overall;
    if (limitReached && !hasShownLimitNotification) {
      setHasShownLimitNotification(true);
      setIsLimitNotificationOpen(true);
    }
    if (!limitReached && hasShownLimitNotification) {
        setHasShownLimitNotification(false);
    }
  }, [totalExpenses, budget.overall, hasShownLimitNotification]);

  useEffect(() => {
    const goalReached = budget.incomeGoal > 0 && totalIncome >= budget.incomeGoal;
    if (goalReached && !hasShownIncomeGoalNotification) {
        setHasShownIncomeGoalNotification(true);
        setIsIncomeGoalNotificationOpen(true);
    }
    if (!goalReached && hasShownIncomeGoalNotification) {
        setHasShownIncomeGoalNotification(false);
    }
  }, [totalIncome, budget.incomeGoal, hasShownIncomeGoalNotification]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    setTransactions(prev => [...prev, { ...transaction, id: crypto.randomUUID() } as Transaction]);
    setIsFormVisible(false);
  };

  const updateTransaction = (updatedTransaction: Transaction) => {
    setTransactions(prev => prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
    setTransactionToEdit(null);
    setIsFormVisible(false);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };
  
  const handleEdit = (transaction: Transaction) => {
    setTransactionToEdit(transaction);
    setIsFormVisible(true);
  };
  
  const handleAddNew = () => {
    setTransactionToEdit(null);
    setIsFormVisible(true);
  };
  
  const handleCloseForm = () => {
    setIsFormVisible(false);
    setTransactionToEdit(null);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Header onOpenSettings={() => setIsSettingsModalOpen(true)} />
      <main className="max-w-4xl mx-auto p-4 md:p-8">
        <Dashboard
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          budget={budget}
          onManageBudget={() => setIsBudgetModalOpen(true)}
        />
        
        <CategoryBudgets 
          budget={budget}
          expensesByCategory={expensesByCategory}
        />

        <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-200">Recent Transactions</h2>
                <button 
                  onClick={handleAddNew}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                  Add Transaction
                </button>
            </div>
            {(isFormVisible || transactionToEdit) && (
              <TransactionForm
                addTransaction={addTransaction}
                updateTransaction={updateTransaction}
                transactionToEdit={transactionToEdit}
                onClose={handleCloseForm}
              />
            )}
            <TransactionList
              transactions={[...currentMonthExpenses, ...currentMonthIncomes]}
              onEdit={handleEdit}
              onDelete={deleteTransaction}
            />
        </div>
      </main>
      {isLimitNotificationOpen && <NotificationModal email={email} phone={phone} onClose={() => setIsLimitNotificationOpen(false)} />}
      {isIncomeGoalNotificationOpen && <IncomeGoalModal email={email} phone={phone} onClose={() => setIsIncomeGoalNotificationOpen(false)} />}
      {isSettingsModalOpen && (
        <SettingsModal 
            email={email}
            phone={phone}
            setEmail={setEmail}
            setPhone={setPhone}
            onClose={() => setIsSettingsModalOpen(false)}
        />
      )}
      {isBudgetModalOpen && (
        <BudgetModal
            initialBudget={budget}
            onSave={setBudget}
            onClose={() => setIsBudgetModalOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
