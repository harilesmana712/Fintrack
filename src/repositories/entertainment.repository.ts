import { pool } from '../config/database.js';
import { EntertainmentBudget } from '../types/finance.js';

export class EntertainmentRepository {
  async getBudget(userId: number, month: number, year: number): Promise<EntertainmentBudget | null> {
    const result = await pool.query(
      'SELECT * FROM entertainment_budgets WHERE user_id = $1 AND month = $2 AND year = $3',
      [userId, month, year]
    );
    return result.rows[0] || null;
  }

  async getActualSpending(userId: number, month: number, year: number): Promise<number> {
    const result = await pool.query(
      `SELECT COALESCE(SUM(t.amount), 0) as total
       FROM transactions t
       JOIN categories c ON t.category_id = c.id
       WHERE t.user_id = $1 
         AND t.type = 'expense' 
         AND c.name = 'Entertainment'
         AND EXTRACT(MONTH FROM t.transaction_date) = $2
         AND EXTRACT(YEAR FROM t.transaction_date) = $3`,
      [userId, month, year]
    );
    return parseFloat(result.rows[0].total);
  }

  async setBudget(userId: number, month: number, year: number, budget: number) {
    await pool.query(
      `INSERT INTO entertainment_budgets (user_id, month, year, monthly_budget)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, month, year) 
       DO UPDATE SET monthly_budget = EXCLUDED.monthly_budget, updated_at = CURRENT_TIMESTAMP`,
      [userId, month, year, budget]
    );
  }
}
