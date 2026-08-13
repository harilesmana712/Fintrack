import { pool } from '../config/database.js';
import { Transaction } from '../types/transaction.js';

export class DashboardRepository {
  async getTransactionSummary(userId: number) {
    const result = await pool.query(
      `SELECT type, COALESCE(SUM(amount), 0) as total 
       FROM transactions 
       WHERE user_id = $1 
       GROUP BY type`,
      [userId]
    );

    let income = 0;
    let expense = 0;

    result.rows.forEach(row => {
      if (row.type === 'income') income = parseFloat(row.total);
      if (row.type === 'expense') expense = parseFloat(row.total);
    });

    return { income, expense };
  }

  async getRecentTransactions(userId: number, limit: number = 5): Promise<Transaction[]> {
    const result = await pool.query(
      `SELECT t.*, c.name as category_name
       FROM transactions t
       LEFT JOIN categories c ON t.category_id = c.id
       WHERE t.user_id = $1
       ORDER BY t.transaction_date DESC, t.created_at DESC
       LIMIT $2`,
      [userId, limit]
    );
    return result.rows;
  }
}
