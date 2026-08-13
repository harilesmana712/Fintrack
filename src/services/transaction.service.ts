import { TransactionRepository } from '../repositories/transaction.repository.js';
import { CreateTransactionDTO, TransactionQuery } from '../types/transaction.js';

export class TransactionService {
  private repository = new TransactionRepository();

  async getTransactions(userId: number, query: TransactionQuery) {
    const limit = query.limit || 10;
    const page = query.page || 1;
    
    
    const [transactions, total] = await Promise.all([
      this.repository.findAll(userId, query),
      this.repository.countTotal(userId, query)
    ]);

    const totalPages = Math.ceil(total / limit);
    const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
    const endItem = Math.min(page * limit, total);

    return {
      transactions,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        startItem,
        endItem
      }
    };
  }

  async createTransaction(userId: number, data: CreateTransactionDTO) {
    if (data.amount <= 0) {
      throw new Error('Amount must be greater than 0');
    }
    return this.repository.create(userId, data);
  }

  async deleteTransaction(userId: number, id: number) {
    const existing = await this.repository.findById(userId, id);
    if (!existing) {
      throw new Error('Transaction not found or unauthorized');
    }
    return this.repository.delete(userId, id);
  }
}
