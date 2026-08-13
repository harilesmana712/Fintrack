export interface Transaction {
  id: number;
  user_id: number;
  category_id: number;
  type: 'income' | 'expense';
  amount: number;
  description: string | null;
  transaction_date: Date;
  category_name?: string; 
}

export interface CreateTransactionDTO {
  category_id: number;
  type: 'income' | 'expense';
  amount: number;
  description?: string;
  transaction_date: string;
}

export interface TransactionQuery {
  page?: number;
  limit?: number;
  type?: 'income' | 'expense';
  category_id?: number;
}
