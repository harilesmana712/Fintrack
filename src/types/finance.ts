export interface FixedCost {
  id: number;
  user_id: number;
  name: string;
  amount: number;
  frequency: 'weekly' | 'monthly' | 'yearly' | 'custom';
  due_day: number | null;
  category: string | null;
  is_active: boolean;
}

export interface CreateFixedCostDTO {
  name: string;
  amount: number;
  frequency: 'weekly' | 'monthly' | 'yearly' | 'custom';
  due_day?: number;
}

export interface Savings {
  id: number;
  user_id: number;
  name: string;
  target_amount: number;
  current_amount: number;
  monthly_target: number;
  deadline: Date | null;
}

export interface CreateSavingsDTO {
  name: string;
  target_amount: number;
  monthly_target: number;
  deadline?: string;
}
export interface EmergencyFund {
  id: number;
  user_id: number;
  target_amount: number;
  current_amount: number;
  monthly_contribution: number;
}

export interface EntertainmentBudget {
  id: number;
  user_id: number;
  month: number;
  year: number;
  monthly_budget: number;
  actual_spent?: number; 
}

export interface Investment {
  id: number;
  user_id: number;
  name: string;
  monthly_target: number;
  current_amount: number;
}

export interface FinancialGoal {
  id: number;
  user_id: number;
  name: string;
  description: string | null;
  target_amount: number;
  current_amount: number;
  deadline: Date | null;
  priority: 'low' | 'medium' | 'high';
  status: 'active' | 'completed' | 'cancelled';
}

export interface CreateGoalDTO {
  name: string;
  description?: string;
  target_amount: number;
  deadline?: string;
  priority: 'low' | 'medium' | 'high';
}

