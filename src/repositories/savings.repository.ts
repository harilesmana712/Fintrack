import { pool } from '../config/database.js';
import { CreateSavingsDTO, Savings } from '../types/finance.js';

export class SavingsRepository {
  async findAll(userId: number): Promise<Savings[]> {
    const result = await pool.query(
      'SELECT * FROM savings WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  }

  async create(userId: number, data: CreateSavingsDTO) {
    const result = await pool.query(
      `INSERT INTO savings (user_id, name, target_amount, monthly_target, deadline)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [userId, data.name, data.target_amount, data.monthly_target, data.deadline || null]
    );
    return result.rows[0];
  }

  async delete(userId: number, id: number) {
    await pool.query('DELETE FROM savings WHERE id = $1 AND user_id = $2', [id, userId]);
  }
}
