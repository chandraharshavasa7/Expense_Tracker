export enum Category {
  FOOD = 'Food',
  TRANSPORT = 'Transport',
  SHOPPING = 'Shopping',
  BILLS = 'Bills',
  ENTERTAINMENT = 'Entertainment',
  HEALTH = 'Health',
  EDUCATION = 'Education',
  OTHER = 'Other',
}

export enum IncomeSource {
    SALARY = 'Salary',
    FREELANCE = 'Freelance',
    INVESTMENTS = 'Investments',
    GIFT = 'Gift',
    OTHER = 'Other',
}

interface BaseTransaction {
  id: string;
  name: string;
  amount: number;
  date: string;
}

export interface Expense extends BaseTransaction {
  type: 'expense';
  category: Category;
}

export interface Income extends BaseTransaction {
    type: 'income';
    source: IncomeSource;
}

export type Transaction = Expense | Income;

export interface Budget {
  overall: number;
  categories: Partial<Record<Category, number>>;
  incomeGoal: number;
}