import { pool } from '../config/database.js';
import { Investment } from '../types/finance.js';

export class InvestmentRepository {
  async findAll(userId: number): Promise<Investment[]> {
    const result = await pool.query('SELECT * FROM investments WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
    return result.rows;
  }

  async create(userId: number, name: string, target: number) {
    await pool.query(
      'INSERT INTO investments (user_id, name, monthly_target) VALUES ($1, $2, $3)',
      [userId, name, target]
    );
  }
}
