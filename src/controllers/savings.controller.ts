import { FastifyRequest, FastifyReply } from 'fastify';
import { SavingsRepository } from '../repositories/savings.repository.js';
import { CreateSavingsDTO } from '../types/finance.js';

const repository = new SavingsRepository();

export const index = async (request: FastifyRequest, reply: FastifyReply) => {
  const savings = await repository.findAll(request.user!.id);
  return reply.view('savings/index', { user: request.user, savings });
};

export const create = async (request: FastifyRequest, reply: FastifyReply) => {
  return reply.view('savings/create', { error: null });
};

export const store = async (request: FastifyRequest<{ Body: CreateSavingsDTO }>, reply: FastifyReply) => {
  try {
    if (request.body.target_amount <= 0) throw new Error('Target amount must be > 0');
    await repository.create(request.user!.id, request.body);
    return reply.redirect('/savings');
  } catch (error: any) {
    return reply.view('savings/create', { error: error.message });
  }
};

export const destroy = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
  await repository.delete(request.user!.id, Number(request.params.id));
  return reply.redirect('/savings');
};
