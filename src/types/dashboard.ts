import { Transaction } from './transaction.js';

export interface FinancialSummary {
  totalIncome: number;
  totalExpense: number;
  actualBalance: number;
  allocatedMoney: number;
  availableBalance: number;
}

export interface DashboardData {
  summary: FinancialSummary;
  recentTransactions: Transaction[];
}
