import { pool } from '../config/database.js';

export class UserRepository {
  async findByEmail(email: string) {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
  }

  async createUser(name: string, email: string, passwordHash: string) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN'); 

      
      const userResult = await client.query(
        'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email',
        [name, email, passwordHash]
      );
      const userId = userResult.rows[0].id;

      
      const categories = [
        ['Salary', 'income'], ['Business', 'income'], ['Investment Income', 'income'], ['Other Income', 'income'],
        ['Food', 'expense'], ['Transportation', 'expense'], ['Bills', 'expense'], ['Shopping', 'expense'],
        ['Entertainment', 'expense'], ['Health', 'expense'], ['Education', 'expense'], ['Other Expense', 'expense']
      ];

      for (const [catName, type] of categories) {
        await client.query(
          'INSERT INTO categories (user_id, name, type) VALUES ($1, $2, $3)',
          [userId, catName, type]
        );
      }

      await client.query('COMMIT'); 
      return userResult.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}
