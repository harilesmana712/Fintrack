import { FastifyRequest, FastifyReply } from 'fastify';
import { DashboardRepository } from '../repositories/dashboard.repository.js';
import { FixedCostRepository } from '../repositories/fixed-cost.repository.js';
import { SavingsRepository } from '../repositories/savings.repository.js';
import { EmergencyFundRepository } from '../repositories/emergency-fund.repository.js';
import { GoalRepository } from '../repositories/goal.repository.js'; 

export const getAnalytics = async (request: FastifyRequest, reply: FastifyReply) => {
  const userId = request.user!.id;
  
  const dashboardRepo = new DashboardRepository();
  const summary = await dashboardRepo.getTransactionSummary(userId);
  
  const income = summary.income;
  const expense = summary.expense;

  
  const savingsRepo = new SavingsRepository();
  const savings = await savingsRepo.findAll(userId);
  const totalMonthlySavingsTarget = savings.reduce((acc, curr) => acc + Number(curr.monthly_target), 0);
  
  let savingsRate = 0;
  if (income > 0) {
    savingsRate = (totalMonthlySavingsTarget / income) * 100;
  }

  
  const fixedCostRepo = new FixedCostRepository();
  const fixedCosts = await fixedCostRepo.findAll(userId);
  const totalMonthlyFixed = fixedCosts
    .filter(fc => fc.is_active && fc.frequency === 'monthly')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  let fixedCostRatio = 0;
  if (income > 0) {
    fixedCostRatio = (totalMonthlyFixed / income) * 100;
  }

  
  const emergencyRepo = new EmergencyFundRepository();
  const emergency = await emergencyRepo.getByUser(userId);
  let emergencyProgress = 0;
  if (emergency && emergency.target_amount > 0) {
    emergencyProgress = (Number(emergency.current_amount) / Number(emergency.target_amount)) * 100;
  }

  
  const goalRepo = new GoalRepository();
  const goals = await goalRepo.findAll(userId);
  
  
  const activeGoalsRemaining = goals
    .filter(g => g.status === 'active')
    .reduce((acc, curr) => acc + (Number(curr.target_amount) - Number(curr.current_amount)), 0);

  
  const remainingForAllocation = income - totalMonthlyFixed - activeGoalsRemaining;

  let suggestions = null;
  if (remainingForAllocation > 0) {
    suggestions = {
      remaining: remainingForAllocation,
      savings: Math.floor(remainingForAllocation * 0.40),      
      emergency: Math.floor(remainingForAllocation * 0.40),    
      entertainment: Math.floor(remainingForAllocation * 0.20) 
    };
  }

  
  const insights: string[] = [];
  
  if (fixedCostRatio > 50) {
    insights.push(`Your fixed costs represent ${fixedCostRatio.toFixed(1)}% of your monthly income. This is quite high. Try to keep it below 50% for better flexibility.`);
  } else if (income > 0) {
    insights.push(`Great job! Your fixed costs are ${fixedCostRatio.toFixed(1)}% of your income, giving you plenty of flexible spending power.`);
  }

  if (savingsRate < 10 && income > 0) {
    insights.push(`You are targeting to save ${savingsRate.toFixed(1)}% of your income. Financial experts recommend aiming for at least 15-20%.`);
  }

  if (emergency) {
    insights.push(`Your emergency fund is ${emergencyProgress.toFixed(1)}% complete. Keep going!`);
  } else {
    insights.push(`You haven't set up an emergency fund. It is highly recommended to have 3-6 months of living expenses saved.`);
  }

  return reply.view('analytics/index', {
    user: request.user,
    savingsRate: savingsRate.toFixed(1),
    fixedCostRatio: fixedCostRatio.toFixed(1),
    emergencyProgress: emergencyProgress.toFixed(1),
    insights,
    suggestions 
  });
};
