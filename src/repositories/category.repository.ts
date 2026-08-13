import { pool } from '../config/database.js';

export class CategoryRepository {
  async findByUser(userId: number) {
    const result = await pool.query(
      'SELECT * FROM categories WHERE user_id = $1 ORDER BY type, name',
      [userId]
    );
    return result.rows;
  }
}
