import { pool } from '../config/database.js';
import { EmergencyFund } from '../types/finance.js';

export class EmergencyFundRepository {
  async getByUser(userId: number): Promise<EmergencyFund | null> {
    const result = await pool.query('SELECT * FROM emergency_funds WHERE user_id = $1 LIMIT 1', [userId]);
    return result.rows[0] || null;
  }

  async upsert(userId: number, target: number, current: number, monthly: number) {
    const existing = await this.getByUser(userId);
    if (existing) {
      await pool.query(
        'UPDATE emergency_funds SET target_amount = $1, current_amount = $2, monthly_contribution = $3, updated_at = CURRENT_TIMESTAMP WHERE user_id = $4',
        [target, current, monthly, userId]
      );
    } else {
      await pool.query(
        'INSERT INTO emergency_funds (user_id, target_amount, current_amount, monthly_contribution) VALUES ($1, $2, $3, $4)',
        [userId, target, current, monthly]
      );
    }
  }
}
