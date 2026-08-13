import { FastifyRequest, FastifyReply } from 'fastify';
import { TransactionService } from '../services/transaction.service.js';
import { CategoryRepository } from '../repositories/category.repository.js';
import { CreateTransactionDTO, TransactionQuery } from '../types/transaction.js';

const transactionService = new TransactionService();
const categoryRepository = new CategoryRepository();

export const index = async (request: FastifyRequest<{ Querystring: TransactionQuery }>, reply: FastifyReply) => {
  const userId = request.user!.id;
  
  
  const query = {
    page: request.query.page ? Number(request.query.page) : 1,
    type: request.query.type,
    category_id: request.query.category_id ? Number(request.query.category_id) : undefined
  };

  const data = await transactionService.getTransactions(userId, query);
  const categories = await categoryRepository.findByUser(userId);

  return reply.view('transactions/index', { 
    ...data, 
    categories, 
    query, 
    user: request.user 
  });
};

export const create = async (request: FastifyRequest, reply: FastifyReply) => {
  const categories = await categoryRepository.findByUser(request.user!.id);
  return reply.view('transactions/create', { categories, error: null });
};

export const store = async (request: FastifyRequest<{ Body: CreateTransactionDTO }>, reply: FastifyReply) => {
  try {
    await transactionService.createTransaction(request.user!.id, request.body);
    return reply.redirect('/transactions');
  } catch (error: any) {
    const categories = await categoryRepository.findByUser(request.user!.id);
    return reply.view('transactions/create', { categories, error: error.message });
  }
};

export const destroy = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
  await transactionService.deleteTransaction(request.user!.id, Number(request.params.id));
  return reply.redirect('/transactions');
};
