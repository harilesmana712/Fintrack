import { pool } from '../config/database.js';
import { CreateGoalDTO, FinancialGoal } from '../types/finance.js';

export class GoalRepository {
  async findAll(userId: number): Promise<FinancialGoal[]> {
    const result = await pool.query(
      `SELECT * FROM financial_goals 
       WHERE user_id = $1 
       ORDER BY 
         CASE status WHEN 'active' THEN 1 WHEN 'completed' THEN 2 ELSE 3 END,
         CASE priority WHEN 'high' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END`,
      [userId]
    );
    return result.rows;
  }

  async create(userId: number, data: CreateGoalDTO) {
    const result = await pool.query(
      `INSERT INTO financial_goals (user_id, name, description, target_amount, deadline, priority)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [userId, data.name, data.description || null, data.target_amount, data.deadline || null, data.priority]
    );
    return result.rows[0];
  }

  async addFunds(userId: number, id: number, amount: number) {
    
    await pool.query(
      `UPDATE financial_goals 
       SET current_amount = current_amount + $1,
           status = CASE WHEN (current_amount + $1) >= target_amount THEN 'completed' ELSE status END,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2 AND user_id = $3`,
      [amount, id, userId]
    );
  }
}
