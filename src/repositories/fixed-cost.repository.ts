import { pool } from '../config/database.js';
import { CreateFixedCostDTO, FixedCost } from '../types/finance.js';

export class FixedCostRepository {
  async findAll(userId: number): Promise<FixedCost[]> {
    const result = await pool.query(
      'SELECT * FROM fixed_costs WHERE user_id = $1 ORDER BY is_active DESC, name ASC',
      [userId]
    );
    return result.rows;
  }

  async create(userId: number, data: CreateFixedCostDTO) {
    const result = await pool.query(
      `INSERT INTO fixed_costs (user_id, name, amount, frequency, due_day)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [userId, data.name, data.amount, data.frequency, data.due_day || null]
    );
    return result.rows[0];
  }

  async toggleActive(userId: number, id: number) {
    await pool.query(
      'UPDATE fixed_costs SET is_active = NOT is_active WHERE id = $1 AND user_id = $2',
      [id, userId]
    );
  }

  async delete(userId: number, id: number) {
    await pool.query('DELETE FROM fixed_costs WHERE id = $1 AND user_id = $2', [id, userId]);
  }
}
