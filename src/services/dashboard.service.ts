import { DashboardRepository } from '../repositories/dashboard.repository.js';
import { FixedCostRepository } from '../repositories/fixed-cost.repository.js';
import { SavingsRepository } from '../repositories/savings.repository.js';
import { EmergencyFundRepository } from '../repositories/emergency-fund.repository.js';
import { EntertainmentRepository } from '../repositories/entertainment.repository.js';
import { InvestmentRepository } from '../repositories/investment.repository.js';
import { DashboardData, FinancialSummary } from '../types/dashboard.js';

export class DashboardService {
  private dashboardRepo = new DashboardRepository();
  private fixedCostRepo = new FixedCostRepository();
  private savingsRepo = new SavingsRepository();
  private emergencyRepo = new EmergencyFundRepository();
  private entertainmentRepo = new EntertainmentRepository();
  private investmentRepo = new InvestmentRepository();

  async getDashboardData(userId: number): Promise<DashboardData> {
    const summary = await this.dashboardRepo.getTransactionSummary(userId);
    const recentTransactions = await this.dashboardRepo.getRecentTransactions(userId);

    const actualBalance = summary.income - summary.expense;

    
    let allocatedMoney = 0;

    
    const fixedCosts = await this.fixedCostRepo.findAll(userId);
    fixedCosts.filter(fc => fc.is_active && fc.frequency === 'monthly').forEach(fc => {
      allocatedMoney += Number(fc.amount);
    });

    
    const savings = await this.savingsRepo.findAll(userId);
    savings.forEach(save => {
      allocatedMoney += Number(save.monthly_target);
    });

    
    const investments = await this.investmentRepo.findAll(userId);
    investments.forEach(inv => {
      allocatedMoney += Number(inv.monthly_target);
    });

    
    const emergencyFund = await this.emergencyRepo.getByUser(userId);
    if (emergencyFund) {
      allocatedMoney += Number(emergencyFund.monthly_contribution);
    }

    
    const now = new Date();
    const entertainmentBudget = await this.entertainmentRepo.getBudget(userId, now.getMonth() + 1, now.getFullYear());
    if (entertainmentBudget) {
      allocatedMoney += Number(entertainmentBudget.monthly_budget);
    }

    
    
    const availableBalance = actualBalance - allocatedMoney;

    const financialSummary: FinancialSummary = {
      totalIncome: summary.income,
      totalExpense: summary.expense,
      actualBalance,
      allocatedMoney,
      availableBalance
    };

    return {
      summary: financialSummary,
      recentTransactions
    };
  }
}
