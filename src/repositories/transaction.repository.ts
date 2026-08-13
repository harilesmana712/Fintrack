import { pool } from '../config/database.js';
import { CreateTransactionDTO, TransactionQuery, Transaction } from '../types/transaction.js';

export class TransactionRepository {
  async findAll(userId: number, query: TransactionQuery): Promise<Transaction[]> {
    const limit = query.limit || 10;
    const page = query.page || 1;
    const offset = (page - 1) * limit;

    let sql = `
      SELECT t.*, c.name as category_name
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.id
      WHERE t.user_id = $1
    `;
    const params: any[] = [userId];
    let paramCount = 1;

    if (query.type) {
      paramCount++;
      sql += ` AND t.type = $${paramCount}`;
      params.push(query.type);
    }
    if (query.category_id) {
      paramCount++;
      sql += ` AND t.category_id = $${paramCount}`;
      params.push(query.category_id);
    }

    sql += ` ORDER BY t.transaction_date DESC, t.created_at DESC LIMIT $${paramCount + 1} OFFSET $${paramCount + 2}`;
    params.push(limit, offset);

    const result = await pool.query(sql, params);
    return result.rows;
  }

  async countTotal(userId: number, query: TransactionQuery): Promise<number> {
    let sql = `SELECT COUNT(*) FROM transactions WHERE user_id = $1`;
    const params: any[] = [userId];
    let paramCount = 1;

    if (query.type) {
      paramCount++;
      sql += ` AND type = $${paramCount}`;
      params.push(query.type);
    }
    if (query.category_id) {
      paramCount++;
      sql += ` AND category_id = $${paramCount}`;
      params.push(query.category_id);
    }

    const result = await pool.query(sql, params);
    return parseInt(result.rows[0].count, 10);
  }

  async findById(userId: number, id: number): Promise<Transaction | null> {
    const result = await pool.query(
      'SELECT * FROM transactions WHERE id = $1 AND user_id = $2',
      [id, userId] 
    );
    return result.rows[0] || null;
  }

  async create(userId: number, data: CreateTransactionDTO) {
    const result = await pool.query(
      `INSERT INTO transactions (user_id, category_id, type, amount, description, transaction_date)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [userId, data.category_id, data.type, data.amount, data.description || null, data.transaction_date]
    );
    return result.rows[0];
  }

  async update(userId: number, id: number, data: CreateTransactionDTO) {
    const result = await pool.query(
      `UPDATE transactions 
       SET category_id = $1, type = $2, amount = $3, description = $4, transaction_date = $5, updated_at = CURRENT_TIMESTAMP
       WHERE id = $6 AND user_id = $7 RETURNING *`,
      [data.category_id, data.type, data.amount, data.description || null, data.transaction_date, id, userId]
    );
    return result.rows[0];
  }

  async delete(userId: number, id: number) {
    await pool.query('DELETE FROM transactions WHERE id = $1 AND user_id = $2', [id, userId]);
  }
}
